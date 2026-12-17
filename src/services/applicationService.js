import {
  collection,
  doc,
  setDoc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  serverTimestamp,
  updateDoc,
  deleteDoc,
} from 'firebase/firestore';
import { db } from '../firebase/config';
import { storageService } from './storageService';

const APPLICATIONS_COLLECTION = 'applications';
const USERS_COLLECTION = 'users';

const requireDb = () => {
  if (!db) {
    throw new Error('Firebase Firestore is not configured. Copy .env.example to .env and add your Firebase credentials.');
  }
};

/**
 * Generate a unique application reference number
 * Format: NOVA-YYYY-XXXXXX
 */
export const generateApplicationReference = () => {
  const year = new Date().getFullYear();
  const randomPart = Math.floor(100000 + Math.random() * 900000);
  return `NOVA-${year}-${randomPart}`;
};

/**
 * Save user profile to Firestore (never stores passwords)
 */
export const saveUserProfile = async (uid, data) => {
  requireDb();
  await setDoc(
    doc(db, USERS_COLLECTION, uid),
    {
      uid,
      fullName: data.fullName,
      email: data.email,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return true;
};

/**
 * Update existing user profile fields in Firestore
 */
export const updateUserProfileDoc = async (uid, data) => {
  requireDb();
  await setDoc(
    doc(db, USERS_COLLECTION, uid),
    {
      fullName: data.fullName,
      updatedAt: serverTimestamp(),
    },
    { merge: true }
  );
  return true;
};

/**
 * Get user profile from Firestore
 */
export const getUserProfile = async (uid) => {
  requireDb();
  const docRef = doc(db, USERS_COLLECTION, uid);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

/**
 * Get timestamp in milliseconds for sorting fallback
 */
const toMillis = (ts) => {
  if (!ts) return 0;
  if (typeof ts.toMillis === 'function') return ts.toMillis();
  if (ts instanceof Date) return ts.getTime();
  return new Date(ts).getTime() || 0;
};

/**
 * Get applications for the current user
 */
export const getUserApplications = async (userId) => {
  requireDb();
  try {
    const q = query(
      collection(db, APPLICATIONS_COLLECTION),
      where('userId', '==', userId),
      orderBy('submittedAt', 'desc')
    );
    const querySnapshot = await getDocs(q);
    return querySnapshot.docs.map((docSnap) => ({
      id: docSnap.id,
      ...docSnap.data(),
    }));
  } catch (error) {
    // Graceful fallback if composite index (userId + submittedAt) is not yet deployed
    if (error?.code === 'failed-precondition') {
      const fallbackQuery = query(
        collection(db, APPLICATIONS_COLLECTION),
        where('userId', '==', userId)
      );
      const querySnapshot = await getDocs(fallbackQuery);
      return querySnapshot.docs
        .map((docSnap) => ({ id: docSnap.id, ...docSnap.data() }))
        .sort((a, b) => toMillis(b.submittedAt) - toMillis(a.submittedAt));
    }
    throw error;
  }
};

/**
 * Submit a new application to Firestore (with duplicate active application guard & optional permitted document upload)
 */
export const submitApplication = async (userId, applicationData, files = {}) => {
  requireDb();
  if (!userId) {
    throw new Error('Authentication required to submit an application.');
  }

  // Prevent duplicate active submissions
  const existingApps = await getUserApplications(userId);
  const activePending = existingApps.find(
    (app) => app.applicationStatus === 'Pending' || app.applicationStatus === 'Under Review'
  );
  if (activePending) {
    throw new Error(
      `You already have an active application (${activePending.applicationReference}) currently "${activePending.applicationStatus}". Please wait until it is reviewed before submitting a new application.`
    );
  }

  const applicationId = `APP-${Date.now()}-${Math.floor(100 + Math.random() * 900)}`;
  const referenceNumber = generateApplicationReference();

  // Handle permitted document uploads if provided
  let identityProofDocument = null;
  let addressProofDocument = null;

  if (files?.identityProofFile) {
    identityProofDocument = await storageService.uploadDocument(
      files.identityProofFile,
      userId,
      applicationId,
      'identity_proof'
    );
  }
  if (files?.addressProofFile) {
    addressProofDocument = await storageService.uploadDocument(
      files.addressProofFile,
      userId,
      applicationId,
      'address_proof'
    );
  }

  // Explicitly construct sanitized identityInformation (no full Aadhaar numbers, OTPs, CVVs, or passwords)
  const rawIdentity = applicationData.identityInformation || {};
  const sanitizedIdentity = {
    panNumber: (rawIdentity.panNumber || '').toUpperCase().trim(),
    aadhaarVerified: Boolean(rawIdentity.aadhaarVerified),
    identityProofType: rawIdentity.identityProofType || '',
    addressProofType: rawIdentity.addressProofType || '',
    ...(identityProofDocument ? { identityProofDocument } : {}),
    ...(addressProofDocument ? { addressProofDocument } : {}),
  };

  const applicationRecord = {
    applicationId,
    applicationReference: referenceNumber,
    userId,
    personalInformation: applicationData.personalInformation || {},
    contactInformation: applicationData.contactInformation || {},
    identityInformation: sanitizedIdentity,
    accountInformation: {
      ...(applicationData.accountInformation || {}),
      initialDeposit: Number(applicationData.accountInformation?.initialDeposit || 0),
    },
    nomineeInformation: applicationData.nomineeInformation || {},
    additionalServices: Array.isArray(applicationData.additionalServices)
      ? applicationData.additionalServices
      : [],
    consentGiven: true,
    applicationStatus: 'Pending',
    submittedAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
  };

  await setDoc(doc(db, APPLICATIONS_COLLECTION, applicationId), applicationRecord);

  await setDoc(
    doc(db, USERS_COLLECTION, userId),
    {
      applicationId,
      applicationReference: referenceNumber,
      lastApplicationAt: serverTimestamp(),
    },
    { merge: true }
  );

  return { applicationId, applicationReference: referenceNumber };
};

/**
 * Get a single application by document ID
 */
export const getApplicationById = async (applicationId) => {
  requireDb();
  const docRef = doc(db, APPLICATIONS_COLLECTION, applicationId);
  const docSnap = await getDoc(docRef);
  if (docSnap.exists()) {
    return { id: docSnap.id, ...docSnap.data() };
  }
  return null;
};

/**
 * Get a single application by reference number (scoped to userId when non-admin)
 */
export const getApplicationByReference = async (referenceNumber, userId = null) => {
  requireDb();
  const constraints = [where('applicationReference', '==', referenceNumber)];
  if (userId) {
    constraints.push(where('userId', '==', userId));
  }
  const q = query(collection(db, APPLICATIONS_COLLECTION), ...constraints);
  const querySnapshot = await getDocs(q);
  if (querySnapshot.empty) return null;
  const docSnap = querySnapshot.docs[0];
  return { id: docSnap.id, ...docSnap.data() };
};

/**
 * Update application status (enforced by Firestore Security Rules: requires admin custom claim)
 */
export const updateApplicationStatus = async (applicationId, status, reviewedBy) => {
  requireDb();
  await updateDoc(doc(db, APPLICATIONS_COLLECTION, applicationId), {
    applicationStatus: status,
    updatedAt: serverTimestamp(),
    reviewedBy,
    reviewedAt: serverTimestamp(),
  });
  return true;
};

/**
 * Get all applications (enforced by Firestore Security Rules: requires admin custom claim)
 */
export const getAllApplications = async () => {
  requireDb();
  const q = query(collection(db, APPLICATIONS_COLLECTION), orderBy('submittedAt', 'desc'));
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }));
};

/**
 * Search applications by reference number (admin)
 */
export const searchApplicationsByReference = async (referenceNumber) => {
  requireDb();
  const q = query(
    collection(db, APPLICATIONS_COLLECTION),
    where('applicationReference', '==', referenceNumber.trim())
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((docSnap) => ({
    id: docSnap.id,
    ...docSnap.data(),
  }));
};

/**
 * Delete an application (enforced by Firestore Security Rules: requires admin custom claim)
 */
export const deleteApplication = async (applicationId) => {
  requireDb();
  await deleteDoc(doc(db, APPLICATIONS_COLLECTION, applicationId));
  return true;
};
