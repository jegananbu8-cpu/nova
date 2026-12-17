/**
 * Form validation utilities for NOVA BANK application
 */

export const VALIDATION_RULES = {
  required: (value, fieldName = 'This field') => {
    if (value === undefined || value === null) {
      return `${fieldName} is required`;
    }
    if (typeof value === 'string' && value.trim() === '') {
      return `${fieldName} is required`;
    }
    return null;
  },
  email: (value) => {
    if (!value) return 'Email address is required';
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(value).trim())) {
      return 'Please enter a valid email address';
    }
    return null;
  },
  mobile: (value) => {
    if (!value) return 'Mobile number is required';
    // Indian mobile number: 10 digits, starts with 6-9
    const mobileRegex = /^[6-9]\d{9}$/;
    if (!mobileRegex.test(String(value).trim())) {
      return 'Please enter a valid 10-digit Indian mobile number starting with 6-9';
    }
    return null;
  },
  pincode: (value) => {
    if (!value) return 'PIN code is required';
    const pincodeRegex = /^[1-9][0-9]{5}$/;
    if (!pincodeRegex.test(String(value).trim())) {
      return 'Please enter a valid 6-digit Indian PIN code';
    }
    return null;
  },
  pan: (value) => {
    if (!value) return null;
    // PAN format: 5 letters, 4 digits, 1 letter (e.g., ABCDE1234F)
    const panRegex = /^[A-Z]{5}[0-9]{4}[A-Z]{1}$/;
    if (!panRegex.test(String(value).trim().toUpperCase())) {
      return 'Please enter a valid PAN number (e.g., ABCDE1234F)';
    }
    return null;
  },
  minLength: (value, min, fieldName = 'This field') => {
    const str = String(value || '').trim();
    if (str.length < min) {
      return `${fieldName} must be at least ${min} characters`;
    }
    return null;
  },
  maxLength: (value, max, fieldName = 'This field') => {
    const str = String(value || '').trim();
    if (str.length > max) {
      return `${fieldName} must not exceed ${max} characters`;
    }
    return null;
  },
  min: (value, min, fieldName = 'Value') => {
    const num = Number(value);
    if (value === '' || Number.isNaN(num) || num < min) {
      return `${fieldName} must be at least ${min.toLocaleString('en-IN')}`;
    }
    return null;
  },
  max: (value, max, fieldName = 'Value') => {
    const num = Number(value);
    if (Number.isNaN(num) || num > max) {
      return `${fieldName} must not exceed ${max.toLocaleString('en-IN')}`;
    }
    return null;
  },
  password: (value) => {
    if (!value || value.length < 6) {
      return 'Password must be at least 6 characters';
    }
    if (value.length > 128) {
      return 'Password must not exceed 128 characters';
    }
    return null;
  },
  confirmPassword: (value, confirmValue) => {
    if (value !== confirmValue) {
      return 'Passwords do not match';
    }
    return null;
  },
  dateOfBirth: (value) => {
    if (!value) {
      return 'Date of birth is required';
    }
    const dob = new Date(value);
    if (Number.isNaN(dob.getTime())) {
      return 'Please enter a valid date of birth';
    }
    const today = new Date();
    if (dob > today) {
      return 'Date of birth cannot be in the future';
    }
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    if (age < 18) {
      return 'Applicant must be at least 18 years old to open an account';
    }
    if (age > 110) {
      return 'Please enter a valid date of birth';
    }
    return null;
  },
  nomineeDateOfBirth: (value) => {
    if (!value) {
      return 'Nominee date of birth is required';
    }
    const dob = new Date(value);
    if (Number.isNaN(dob.getTime())) {
      return 'Please enter a valid date of birth';
    }
    const today = new Date();
    if (dob > today) {
      return 'Nominee date of birth cannot be in the future';
    }
    let age = today.getFullYear() - dob.getFullYear();
    const m = today.getMonth() - dob.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < dob.getDate())) {
      age--;
    }
    if (age > 115) {
      return 'Please enter a valid date of birth';
    }
    return null;
  },
};

/**
 * Validate multiple fields and return errors object
 */
export const validateForm = (fields, values = {}) => {
  const errors = {};
  Object.keys(fields).forEach((fieldName) => {
    const fieldRules = fields[fieldName];
    const value = values[fieldName] ?? '';
    const fieldErrors = [];

    if (Array.isArray(fieldRules)) {
      fieldRules.forEach((rule) => {
        const error = rule(value);
        if (error) {
          fieldErrors.push(error);
        }
      });
    } else if (typeof fieldRules === 'function') {
      const error = fieldRules(value);
      if (error) {
        fieldErrors.push(error);
      }
    }

    if (fieldErrors.length > 0) {
      errors[fieldName] = fieldErrors[0];
    }
  });
  return errors;
};
