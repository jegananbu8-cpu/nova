import { Edit2, CheckCircle, AlertTriangle, FileText } from 'lucide-react';
import Checkbox from '../common/Checkbox';
import { formatCurrency, toTitleCase, formatDate } from '../../utils/formatDate';
import {
  ADDITIONAL_SERVICES_OPTIONS,
  INDIAN_STATES,
  BRANCH_OPTIONS,
  ACCOUNT_TYPE_OPTIONS,
  ACCOUNT_HOLDER_TYPE_OPTIONS,
  IDENTITY_PROOF_OPTIONS,
  ADDRESS_PROOF_OPTIONS,
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
  OCCUPATION_OPTIONS,
  RELATIONSHIP_OPTIONS,
} from '../../utils/constants';

const OPTION_LABELS = {
  ...Object.fromEntries(INDIAN_STATES.map((o) => [o.value, o.label])),
  ...Object.fromEntries(BRANCH_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(ACCOUNT_TYPE_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(ACCOUNT_HOLDER_TYPE_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(IDENTITY_PROOF_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(ADDRESS_PROOF_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(GENDER_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(MARITAL_STATUS_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(OCCUPATION_OPTIONS.map((o) => [o.value, o.label])),
  ...Object.fromEntries(RELATIONSHIP_OPTIONS.map((o) => [o.value, o.label])),
};

const serviceLabels = Object.fromEntries(
  ADDITIONAL_SERVICES_OPTIONS.map((s) => [s.value, s.label])
);

const SECTION_CONFIG = [
  { key: 'personalInformation', title: 'Personal Information', step: 1 },
  { key: 'contactInformation', title: 'Contact Information', step: 2 },
  { key: 'identityInformation', title: 'Identity Information', step: 3 },
  { key: 'accountInformation', title: 'Account Information', step: 4 },
  { key: 'nomineeInformation', title: 'Nominee Information', step: 5 },
];

const FIELD_LABELS = {
  fullName: 'Full Name',
  dateOfBirth: 'Date of Birth',
  gender: 'Gender',
  fathersName: "Father's Name",
  mothersName: "Mother's Name",
  maritalStatus: 'Marital Status',
  nationality: 'Nationality',
  occupation: 'Occupation',
  mobileNumber: 'Mobile Number',
  emailAddress: 'Email Address',
  doorNumberStreet: 'Door Number & Street',
  city: 'City',
  district: 'District',
  state: 'State',
  pincode: 'PIN Code',
  country: 'Country',
  panNumber: 'PAN Number',
  identityProofType: 'Identity Proof Type',
  addressProofType: 'Address Proof Type',
  aadhaarVerified: 'Aadhaar Verification Status',
  accountType: 'Account Type',
  accountHolderType: 'Account Holder Type',
  preferredBranch: 'Preferred Branch',
  initialDeposit: 'Initial Deposit',
  preferredCurrency: 'Preferred Currency',
  nomineeName: 'Nominee Full Name',
  relationship: 'Relationship',
  nomineeDob: 'Nominee Date of Birth',
  nomineeMobile: 'Nominee Mobile',
  nomineeAddress: 'Nominee Address',
};

const StepReview = ({
  data,
  uploadedFiles,
  onEditStep,
  termsAccepted,
  setTermsAccepted,
  declarationAccepted,
  setDeclarationAccepted,
}) => {
  const draft = data || {};
  const currency = draft.accountInformation?.preferredCurrency || 'INR';

  const formatValue = (key, value) => {
    if (value === undefined || value === null || value === '') return 'Not provided';
    if (key === 'initialDeposit') return formatCurrency(value, currency);
    if (key === 'dateOfBirth' || key === 'nomineeDob') return formatDate(value);
    if (key === 'aadhaarVerified') return value ? 'Verified (Demo Status)' : 'Not Verified';
    if (key === 'panNumber') return String(value).toUpperCase();
    if (OPTION_LABELS[value]) return OPTION_LABELS[value];
    if (key === 'nationality') return toTitleCase(value);
    return String(value);
  };

  const selectedServices = Array.isArray(draft.additionalServices) ? draft.additionalServices : [];

  return (
    <div className="space-y-6">
      {/* Prototype Disclaimer */}
      <div className="bg-amber-50 border border-amber-200 rounded-2xl p-4">
        <div className="flex items-start gap-3">
          <AlertTriangle size={20} className="text-amber-600 mt-0.5 shrink-0" />
          <p className="text-xs sm:text-sm text-amber-900 leading-relaxed">
            <strong>Educational Prototype Notice:</strong> Please verify all details carefully before submitting. Submitting this form creates a demonstration application record in Firebase and does <strong>not</strong> open a real bank account or perform real KYC verification.
          </p>
        </div>
      </div>

      {/* Section Summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {SECTION_CONFIG.map(({ key, title, step }) => {
          const sectionData = draft[key] || {};
          const entries = Object.entries(sectionData);

          return (
            <div key={key} className="card p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
                <h4 className="font-semibold text-navy-900">{title}</h4>
                <button
                  type="button"
                  onClick={() => onEditStep(step)}
                  className="inline-flex items-center gap-1 text-xs font-medium text-navy-700 hover:text-navy-900 bg-lightblue-50 hover:bg-lightblue-100 px-2.5 py-1 rounded-lg transition-colors"
                >
                  <Edit2 size={13} />
                  Edit
                </button>
              </div>
              <div className="space-y-2.5">
                {entries.map(([fieldKey, val]) => (
                  <div key={fieldKey} className="flex items-start justify-between gap-4 text-sm">
                    <span className="text-gray-500 shrink-0">
                      {FIELD_LABELS[fieldKey] || toTitleCase(fieldKey)}
                    </span>
                    <span className="font-medium text-gray-900 text-right break-words">
                      {formatValue(fieldKey, val)}
                    </span>
                  </div>
                ))}
                {key === 'identityInformation' &&
                  (uploadedFiles?.identityProofFile || uploadedFiles?.addressProofFile) && (
                    <div className="pt-2 mt-2 border-t border-gray-100 space-y-1.5 text-xs text-navy-700">
                      {uploadedFiles.identityProofFile && (
                        <div className="flex items-center gap-1.5">
                          <FileText size={14} />
                          <span>ID File: {uploadedFiles.identityProofFile.name}</span>
                        </div>
                      )}
                      {uploadedFiles.addressProofFile && (
                        <div className="flex items-center gap-1.5">
                          <FileText size={14} />
                          <span>Address File: {uploadedFiles.addressProofFile.name}</span>
                        </div>
                      )}
                    </div>
                  )}
              </div>
            </div>
          );
        })}

        {/* Additional Services Card */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-4 pb-3 border-b border-gray-100">
            <div className="flex items-center gap-2">
              <CheckCircle size={18} className="text-green-600" />
              <h4 className="font-semibold text-navy-900">Additional Services</h4>
            </div>
            <button
              type="button"
              onClick={() => onEditStep(6)}
              className="inline-flex items-center gap-1 text-xs font-medium text-navy-700 hover:text-navy-900 bg-lightblue-50 hover:bg-lightblue-100 px-2.5 py-1 rounded-lg transition-colors"
            >
              <Edit2 size={13} />
              Edit
            </button>
          </div>
          <div className="flex flex-wrap gap-2">
            {selectedServices.length > 0 ? (
              selectedServices.map((val) => (
                <span
                  key={val}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-green-50 text-green-700 border border-green-200"
                >
                  {serviceLabels[val] || toTitleCase(val)}
                </span>
              ))
            ) : (
              <span className="text-sm text-gray-400 italic">No additional services selected</span>
            )}
          </div>
        </div>
      </div>

      {/* Consent & Declaration Checkboxes */}
      <div className="bg-lightblue-50 border border-lightblue-200 rounded-2xl p-6 space-y-3">
        <h4 className="font-semibold text-navy-900 mb-2">Terms &amp; Applicant Declaration</h4>
        <Checkbox
          id="terms"
          checked={termsAccepted}
          onChange={(e) => setTermsAccepted(e.target.checked)}
          label={
            <span>
              I have read and agree to the{' '}
              <strong className="text-navy-800 underline">Terms and Conditions</strong> and Privacy Policy of NOVA BANK (Educational Prototype).
            </span>
          }
        />
        <Checkbox
          id="declaration"
          checked={declarationAccepted}
          onChange={(e) => setDeclarationAccepted(e.target.checked)}
          label="I declare that all information provided in this application is accurate to the best of my knowledge, and I understand this prototype does not perform actual KYC verification or open a real bank account."
        />
      </div>
    </div>
  );
};

export default StepReview;
