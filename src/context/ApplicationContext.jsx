import { createContext, useContext, useState } from 'react';

const INITIAL_DRAFT = {
  personalInformation: {
    nationality: 'indian',
  },
  contactInformation: {
    country: 'India',
  },
  identityInformation: {
    aadhaarVerified: false,
  },
  accountInformation: {
    preferredCurrency: 'INR',
  },
  nomineeInformation: {},
  additionalServices: [],
};

const ApplicationContext = createContext(null);

export const ApplicationProvider = ({ children }) => {
  const [draftApplication, setDraftApplication] = useState(INITIAL_DRAFT);
  const [uploadedFiles, setUploadedFiles] = useState({
    identityProofFile: null,
    addressProofFile: null,
  });
  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [applicationReference, setApplicationReference] = useState(null);
  const [privacyConsent, setPrivacyConsent] = useState(false);

  const updateStepData = (step, data) => {
    setDraftApplication((prev) => ({
      ...prev,
      [step]: Array.isArray(data) ? data : { ...prev[step], ...data },
    }));
  };

  const updateUploadedFile = (fieldKey, file) => {
    setUploadedFiles((prev) => ({
      ...prev,
      [fieldKey]: file,
    }));
  };

  const resetApplication = () => {
    setDraftApplication(INITIAL_DRAFT);
    setUploadedFiles({
      identityProofFile: null,
      addressProofFile: null,
    });
    setCurrentStep(1);
    setSubmitted(false);
    setApplicationReference(null);
    setPrivacyConsent(false);
  };

  const value = {
    draftApplication,
    uploadedFiles,
    updateUploadedFile,
    currentStep,
    setCurrentStep,
    updateStepData,
    isSubmitting,
    setIsSubmitting,
    submitted,
    setSubmitted,
    applicationReference,
    setApplicationReference,
    privacyConsent,
    setPrivacyConsent,
    resetApplication,
  };

  return <ApplicationContext.Provider value={value}>{children}</ApplicationContext.Provider>;
};

// eslint-disable-next-line react-refresh/only-export-components
export const useApplication = () => {
  const context = useContext(ApplicationContext);
  if (!context) {
    throw new Error('useApplication must be used within an ApplicationProvider');
  }
  return context;
};
