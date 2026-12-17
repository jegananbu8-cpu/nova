import { useState, useEffect, useCallback, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, CheckCircle } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useApplication } from '../../context/ApplicationContext';
import { submitApplication } from '../../services/applicationService';
import { FORM_STEPS, MAX_INITIAL_DEPOSIT, MIN_INITIAL_DEPOSIT } from '../../utils/constants';
import { validateForm, VALIDATION_RULES } from '../../utils/validation';
import ProgressBar from '../common/ProgressBar';
import Button from '../common/Button';
import Alert from '../common/Alert';
import DashboardLayout from '../../layouts/DashboardLayout';
import StepPersonal from './StepPersonal';
import StepContact from './StepContact';
import StepIdentity from './StepIdentity';
import StepAccount from './StepAccount';
import StepNominee from './StepNominee';
import StepAdditional from './StepAdditional';
import StepReview from './StepReview';

const STEP_COMPONENTS = [
  StepPersonal,
  StepContact,
  StepIdentity,
  StepAccount,
  StepNominee,
  StepAdditional,
  StepReview,
];

const STEP_KEYS = [
  'personalInformation',
  'contactInformation',
  'identityInformation',
  'accountInformation',
  'nomineeInformation',
  'additionalServices',
  'review',
];

const STEP_VALIDATION_SCHEMA = {
  personalInformation: {
    fullName: [
      (v) => VALIDATION_RULES.required(v, 'Full Name'),
      (v) => VALIDATION_RULES.minLength(v, 2, 'Full Name'),
      (v) => VALIDATION_RULES.maxLength(v, 100, 'Full Name'),
    ],
    dateOfBirth: [VALIDATION_RULES.dateOfBirth],
    gender: [(v) => VALIDATION_RULES.required(v, 'Gender')],
    fathersName: [
      (v) => VALIDATION_RULES.required(v, "Father's Name"),
      (v) => VALIDATION_RULES.minLength(v, 2, "Father's Name"),
      (v) => VALIDATION_RULES.maxLength(v, 100, "Father's Name"),
    ],
    mothersName: [
      (v) => VALIDATION_RULES.required(v, "Mother's Name"),
      (v) => VALIDATION_RULES.minLength(v, 2, "Mother's Name"),
      (v) => VALIDATION_RULES.maxLength(v, 100, "Mother's Name"),
    ],
    maritalStatus: [(v) => VALIDATION_RULES.required(v, 'Marital Status')],
    nationality: [(v) => VALIDATION_RULES.required(v, 'Nationality')],
    occupation: [(v) => VALIDATION_RULES.required(v, 'Occupation')],
  },
  contactInformation: {
    mobileNumber: [
      (v) => VALIDATION_RULES.required(v, 'Mobile Number'),
      VALIDATION_RULES.mobile,
    ],
    emailAddress: [
      (v) => VALIDATION_RULES.required(v, 'Email Address'),
      VALIDATION_RULES.email,
      (v) => VALIDATION_RULES.maxLength(v, 120, 'Email Address'),
    ],
    doorNumberStreet: [
      (v) => VALIDATION_RULES.required(v, 'Door Number and Street'),
      (v) => VALIDATION_RULES.minLength(v, 3, 'Door Number and Street'),
      (v) => VALIDATION_RULES.maxLength(v, 150, 'Door Number and Street'),
    ],
    city: [
      (v) => VALIDATION_RULES.required(v, 'City'),
      (v) => VALIDATION_RULES.minLength(v, 2, 'City'),
      (v) => VALIDATION_RULES.maxLength(v, 60, 'City'),
    ],
    district: [
      (v) => VALIDATION_RULES.required(v, 'District'),
      (v) => VALIDATION_RULES.minLength(v, 2, 'District'),
      (v) => VALIDATION_RULES.maxLength(v, 60, 'District'),
    ],
    state: [(v) => VALIDATION_RULES.required(v, 'State')],
    pincode: [(v) => VALIDATION_RULES.required(v, 'PIN Code'), VALIDATION_RULES.pincode],
    country: [
      (v) => VALIDATION_RULES.required(v, 'Country'),
      (v) => VALIDATION_RULES.minLength(v, 2, 'Country'),
      (v) => VALIDATION_RULES.maxLength(v, 60, 'Country'),
    ],
  },
  identityInformation: {
    panNumber: [(v) => (v ? VALIDATION_RULES.pan(v) : null)],
    identityProofType: [(v) => VALIDATION_RULES.required(v, 'Identity Proof Type')],
    addressProofType: [(v) => VALIDATION_RULES.required(v, 'Address Proof Type')],
  },
  accountInformation: {
    accountType: [(v) => VALIDATION_RULES.required(v, 'Account Type')],
    accountHolderType: [(v) => VALIDATION_RULES.required(v, 'Account Holder Type')],
    preferredBranch: [(v) => VALIDATION_RULES.required(v, 'Preferred Branch')],
    initialDeposit: [
      (v) => VALIDATION_RULES.required(v, 'Initial Deposit'),
      (v) => VALIDATION_RULES.min(v, MIN_INITIAL_DEPOSIT, 'Initial Deposit'),
      (v) => VALIDATION_RULES.max(v, MAX_INITIAL_DEPOSIT, 'Initial Deposit'),
    ],
    preferredCurrency: [(v) => VALIDATION_RULES.required(v, 'Preferred Currency')],
  },
  nomineeInformation: {
    nomineeName: [
      (v) => VALIDATION_RULES.required(v, 'Nominee Full Name'),
      (v) => VALIDATION_RULES.minLength(v, 2, 'Nominee Full Name'),
      (v) => VALIDATION_RULES.maxLength(v, 100, 'Nominee Full Name'),
    ],
    relationship: [(v) => VALIDATION_RULES.required(v, 'Relationship')],
    nomineeDob: [VALIDATION_RULES.nomineeDateOfBirth],
    nomineeMobile: [
      (v) => VALIDATION_RULES.required(v, 'Nominee Mobile Number'),
      VALIDATION_RULES.mobile,
    ],
    nomineeAddress: [
      (v) => VALIDATION_RULES.required(v, 'Nominee Address'),
      (v) => VALIDATION_RULES.minLength(v, 5, 'Nominee Address'),
      (v) => VALIDATION_RULES.maxLength(v, 200, 'Nominee Address'),
    ],
  },
};

const ApplicationForm = () => {
  const navigate = useNavigate();
  const { user, userProfile } = useAuth();
  const {
    draftApplication,
    uploadedFiles,
    updateUploadedFile,
    currentStep,
    setCurrentStep,
    updateStepData,
    isSubmitting,
    setIsSubmitting,
    privacyConsent,
    setPrivacyConsent,
    resetApplication,
  } = useApplication();

  const [errors, setErrors] = useState({});
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [declarationAccepted, setDeclarationAccepted] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const submitLockRef = useRef(false);

  // Prefill name/email from user profile if empty
  useEffect(() => {
    if (user) {
      if (!draftApplication.personalInformation?.fullName && (userProfile?.fullName || user.displayName)) {
        updateStepData('personalInformation', {
          fullName: userProfile?.fullName || user.displayName,
        });
      }
      if (!draftApplication.contactInformation?.emailAddress && user.email) {
        updateStepData('contactInformation', {
          emailAddress: user.email,
        });
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user, userProfile]);

  const currentStepIndex = currentStep - 1;
  const StepComponent = STEP_COMPONENTS[currentStepIndex];

  const validateStepByIndex = useCallback(
    (stepIdx) => {
      const stepKey = STEP_KEYS[stepIdx];
      const schema = STEP_VALIDATION_SCHEMA[stepKey];
      const stepValues = draftApplication[stepKey] || {};
      const stepErrors = schema ? validateForm(schema, stepValues) : {};

      if (stepKey === 'personalInformation' && !privacyConsent) {
        stepErrors.privacyConsent = 'Please confirm your consent before proceeding.';
      }

      setErrors((prev) => ({ ...prev, [stepKey]: stepErrors }));
      return Object.keys(stepErrors).length === 0;
    },
    [draftApplication, privacyConsent]
  );

  const goToStep = (step) => {
    setSubmitError(null);
    setCurrentStep(step);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNext = () => {
    setSubmitError(null);
    if (!validateStepByIndex(currentStepIndex)) {
      setSubmitError('Please resolve the highlighted errors before continuing.');
      return;
    }
    if (currentStep < STEP_COMPONENTS.length) {
      setCurrentStep(currentStep + 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    setSubmitError(null);
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitLockRef.current || isSubmitting) return;

    setSubmitError(null);

    if (!termsAccepted || !declarationAccepted) {
      setSubmitError('Please accept both the Terms & Conditions and Applicant Declaration to submit.');
      return;
    }

    // Validate all required steps
    let firstInvalidStep = null;
    for (let i = 0; i < 5; i++) {
      const valid = validateStepByIndex(i);
      if (!valid && firstInvalidStep === null) {
        firstInvalidStep = i + 1;
      }
    }

    if (firstInvalidStep !== null) {
      setCurrentStep(firstInvalidStep);
      setSubmitError('Some required fields need attention. Please review the highlighted step.');
      return;
    }

    if (!user) {
      setSubmitError('You must be signed in to submit an application.');
      return;
    }

    submitLockRef.current = true;
    setIsSubmitting(true);
    try {
      const result = await submitApplication(user.uid, draftApplication, uploadedFiles);
      const refNumber = result.applicationReference;
      const appId = result.applicationId;
      resetApplication();
      navigate(`/success/${refNumber}`, { state: { applicationId: appId, applicationReference: refNumber } });
    } catch (error) {
      console.error('Submission error:', error);
      setSubmitError(error.message || 'Failed to submit application. Please try again.');
    } finally {
      setIsSubmitting(false);
      submitLockRef.current = false;
    }
  };

  const isLastStep = currentStep === STEP_COMPONENTS.length;

  return (
    <DashboardLayout>
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
            <div>
              <h1 className="text-2xl sm:text-3xl font-bold text-navy-900">
                Open NOVA BANK Account
              </h1>
              <p className="text-sm text-gray-500 mt-1">
                {FORM_STEPS[currentStepIndex].title} &mdash; {FORM_STEPS[currentStepIndex].desc}
              </p>
            </div>
            <span className="text-xs sm:text-sm font-semibold text-navy-700 bg-lightblue-100 px-3.5 py-1.5 rounded-full">
              Step {currentStep} of {STEP_COMPONENTS.length}
            </span>
          </div>

          <ProgressBar
            currentStep={currentStep}
            totalSteps={STEP_COMPONENTS.length}
            onStepClick={goToStep}
          />
        </div>

        {submitError && (
          <div className="mb-6">
            <Alert type="error" message={submitError} dismissible onDismiss={() => setSubmitError(null)} />
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="space-y-6 animate-slide-up">
          <StepComponent
            data={draftApplication}
            onChange={updateStepData}
            errors={errors}
            uploadedFiles={uploadedFiles}
            updateUploadedFile={updateUploadedFile}
            privacyConsent={privacyConsent}
            setPrivacyConsent={setPrivacyConsent}
            onEditStep={goToStep}
            termsAccepted={termsAccepted}
            setTermsAccepted={setTermsAccepted}
            declarationAccepted={declarationAccepted}
            setDeclarationAccepted={setDeclarationAccepted}
          />

          {/* Navigation Buttons */}
          <div className="flex flex-col-reverse sm:flex-row justify-between items-stretch sm:items-center gap-4 pt-6 border-t border-gray-200">
            <div className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
              {draftApplication.personalInformation?.fullName ? (
                <>
                  Applicant:{' '}
                  <span className="font-semibold text-navy-800">
                    {draftApplication.personalInformation.fullName}
                  </span>
                </>
              ) : (
                'Complete each step to submit your application'
              )}
            </div>

            <div className="flex items-center justify-end gap-3">
              {currentStep > 1 && (
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handlePrev}
                  disabled={isSubmitting}
                >
                  <ArrowLeft size={18} className="mr-2" />
                  Back
                </Button>
              )}

              {!isLastStep ? (
                <Button
                  type="button"
                  variant="primary"
                  onClick={handleNext}
                  disabled={isSubmitting}
                >
                  Next Step
                  <ArrowRight size={18} className="ml-2" />
                </Button>
              ) : (
                <Button
                  type="submit"
                  variant="success"
                  loading={isSubmitting}
                  disabled={isSubmitting || !termsAccepted || !declarationAccepted}
                >
                  <CheckCircle size={18} className="mr-2" />
                  {isSubmitting ? 'Submitting...' : 'Submit Application'}
                </Button>
              )}
            </div>
          </div>
        </form>
      </div>
    </DashboardLayout>
  );
};

export default ApplicationForm;
