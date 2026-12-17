import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  sendEmailVerification,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../firebase/config';
import { saveUserProfile } from './applicationService';

const AUTH_ERROR_MESSAGES = {
  'auth/email-already-in-use': 'An account with this email already exists.',
  'auth/invalid-email': 'Please enter a valid email address.',
  'auth/weak-password': 'Password should be at least 6 characters long.',
  'auth/user-not-found': 'No account found with this email address.',
  'auth/wrong-password': 'Incorrect email or password.',
  'auth/invalid-credential': 'Invalid email or password. Please check your credentials.',
  'auth/too-many-requests': 'Too many failed attempts. Please try again later.',
  'auth/network-request-failed': 'Network error. Please check your internet connection.',
  'auth/configuration-not-found': 'Firebase Authentication is not configured. Check your .env file.',
};

export const getAuthErrorMessage = (error) => {
  if (!error) return 'An unexpected authentication error occurred.';
  if (error.code && AUTH_ERROR_MESSAGES[error.code]) {
    return AUTH_ERROR_MESSAGES[error.code];
  }
  return error.message || 'Authentication failed. Please try again.';
};

const requireAuthService = () => {
  if (!auth) {
    throw new Error('Firebase is not configured. Copy .env.example to .env and add your Firebase credentials.');
  }
};

export const authService = {
  /**
   * Register a new user with email and password, save profile in Firestore, and send email verification
   */
  async register({ email, password, fullName }) {
    requireAuthService();
    const userCredential = await createUserWithEmailAndPassword(auth, email.trim(), password);
    const user = userCredential.user;

    await updateProfile(user, { displayName: fullName.trim() });

    await saveUserProfile(user.uid, {
      fullName: fullName.trim(),
      email: email.trim(),
    });

    await sendEmailVerification(user);

    return { user, emailVerified: user.emailVerified };
  },

  /**
   * Login with email and password
   */
  async login({ email, password }) {
    requireAuthService();
    const userCredential = await signInWithEmailAndPassword(auth, email.trim(), password);
    return { user: userCredential.user };
  },

  /**
   * Send password reset email
   */
  async forgotPassword(email) {
    requireAuthService();
    await sendPasswordResetEmail(auth, email.trim());
    return true;
  },

  /**
   * Send email verification to current user
   */
  async verifyEmail() {
    if (!auth.currentUser) {
      throw new Error('No authenticated user found.');
    }
    await sendEmailVerification(auth.currentUser);
    return true;
  },

  /**
   * Reload current user to refresh emailVerified and token state
   */
  async reloadUser() {
    if (!auth.currentUser) return null;
    await auth.currentUser.reload();
    return auth.currentUser;
  },

  /**
   * Update Firebase Auth display name
   */
  async updateDisplayName(fullName) {
    if (!auth.currentUser) {
      throw new Error('No authenticated user found.');
    }
    await updateProfile(auth.currentUser, { displayName: fullName.trim() });
    return auth.currentUser;
  },

  /**
   * Logout user
   */
  async logout() {
    if (!auth) return true;
    await signOut(auth);
    return true;
  },
};

export default authService;
