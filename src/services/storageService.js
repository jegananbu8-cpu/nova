import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import { storage } from '../firebase/config';
import { MAX_FILE_SIZE } from '../utils/constants';

export const ALLOWED_DOCUMENT_TYPES = [
  'application/pdf',
  'image/jpeg',
  'image/jpg',
  'image/png',
  'image/webp',
];

export const validateDocumentFile = (file) => {
  if (!file) return 'No file selected.';
  if (!ALLOWED_DOCUMENT_TYPES.includes(file.type)) {
    return 'Invalid file type. Only PDF, JPG, PNG, and WEBP files are permitted.';
  }
  if (file.size > MAX_FILE_SIZE) {
    return 'File size exceeds the 5 MB limit.';
  }
  return null;
};

export const storageService = {
  /**
   * Upload a permitted KYC document file to Firebase Storage
   * @param {File} file
   * @param {string} userId
   * @param {string} applicationId
   * @param {string} fieldName
   * @returns {Promise<{ url: string, path: string, fileName: string, contentType: string, size: number }>}
   */
  async uploadDocument(file, userId, applicationId, fieldName) {
    const validationError = validateDocumentFile(file);
    if (validationError) {
      throw new Error(validationError);
    }
    if (!storage) {
      throw new Error('Firebase Storage is not configured. Check your .env file.');
    }
    if (!userId) {
      throw new Error('User must be authenticated to upload documents.');
    }

    const sanitizedName = file.name.replace(/[^a-zA-Z0-9._-]/g, '_');
    const path = `documents/${userId}/${applicationId}/${fieldName}/${Date.now()}_${sanitizedName}`;
    const fileRef = ref(storage, path);

    await uploadBytes(fileRef, file, { contentType: file.type });
    const url = await getDownloadURL(fileRef);

    return {
      url,
      path,
      fileName: file.name,
      contentType: file.type,
      size: file.size,
    };
  },

  async getDownloadURL(path) {
    const fileRef = ref(storage, path);
    return getDownloadURL(fileRef);
  },

  async deleteFile(path) {
    const fileRef = ref(storage, path);
    await deleteObject(fileRef);
    return true;
  },
};

export default storageService;
