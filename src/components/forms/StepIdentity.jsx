import { useState } from 'react';
import { ShieldCheck, FileText, Upload, X, CheckCircle2 } from 'lucide-react';
import Input from '../common/Input';
import Select from '../common/Select';
import Checkbox from '../common/Checkbox';
import FormSection from '../common/FormSection';
import { IDENTITY_PROOF_OPTIONS, ADDRESS_PROOF_OPTIONS } from '../../utils/constants';
import { validateDocumentFile } from '../../services/storageService';

const StepIdentity = ({ data, onChange, errors, uploadedFiles, updateUploadedFile }) => {
  const info = data.identityInformation || {};
  const stepErrors = errors.identityInformation || {};
  const [fileErrors, setFileErrors] = useState({});

  const handleChange = (field, value) => {
    onChange('identityInformation', { [field]: value });
  };

  const handleFileSelect = (fieldKey, file) => {
    if (!file) return;
    const validationErr = validateDocumentFile(file);
    if (validationErr) {
      setFileErrors((prev) => ({ ...prev, [fieldKey]: validationErr }));
      return;
    }
    setFileErrors((prev) => ({ ...prev, [fieldKey]: null }));
    updateUploadedFile(fieldKey, file);
  };

  const clearFile = (fieldKey) => {
    setFileErrors((prev) => ({ ...prev, [fieldKey]: null }));
    updateUploadedFile(fieldKey, null);
  };

  return (
    <FormSection
      title="Identity & Document Verification"
      subtitle="Select your identity and address proof types. Optional supporting documents can be uploaded securely (PDF, JPG, PNG, WEBP up to 5 MB)."
      icon={<ShieldCheck size={20} />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <Input
          id="panNumber"
          label="PAN Number (Optional)"
          icon={<FileText size={18} />}
          type="text"
          placeholder="ABCDE1234F"
          value={info.panNumber || ''}
          error={stepErrors.panNumber}
          onChange={(e) => handleChange('panNumber', e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
          maxLength={10}
          helper="Format: 5 uppercase letters, 4 digits, 1 uppercase letter"
        />

        <div className="flex items-center pt-1 md:pt-5">
          <Checkbox
            id="aadhaarVerified"
            checked={Boolean(info.aadhaarVerified)}
            onChange={(e) => handleChange('aadhaarVerified', e.target.checked)}
            label={
              <span>
                <strong className="text-navy-800">Aadhaar Verification Status (Demo Toggle)</strong>
                <span className="block text-xs text-gray-500 mt-0.5">
                  Confirm verification status only. Full Aadhaar numbers are never collected or stored.
                </span>
              </span>
            }
          />
        </div>

        <Select
          id="identityProofType"
          label="Identity Proof Type *"
          options={IDENTITY_PROOF_OPTIONS}
          placeholder="Select ID proof type"
          value={info.identityProofType || ''}
          error={stepErrors.identityProofType}
          onChange={(e) => handleChange('identityProofType', e.target.value)}
        />

        <Select
          id="addressProofType"
          label="Address Proof Type *"
          options={ADDRESS_PROOF_OPTIONS}
          placeholder="Select address proof type"
          value={info.addressProofType || ''}
          error={stepErrors.addressProofType}
          onChange={(e) => handleChange('addressProofType', e.target.value)}
        />

        {/* Permitted Document Uploads */}
        <div className="mb-4">
          <label className="label" htmlFor="identityProofFile">
            Upload Identity Proof (Optional)
          </label>
          {uploadedFiles?.identityProofFile ? (
            <div className="flex items-center justify-between p-3 rounded-xl border border-green-200 bg-green-50 text-sm">
              <div className="flex items-center gap-2 truncate">
                <CheckCircle2 size={18} className="text-green-600 shrink-0" />
                <span className="truncate font-medium text-green-900">
                  {uploadedFiles.identityProofFile.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => clearFile('identityProofFile')}
                className="text-gray-500 hover:text-red-600 p-1"
                aria-label="Remove identity proof file"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <label
              htmlFor="identityProofFile"
              className="flex items-center justify-center gap-2 p-3.5 rounded-xl border-2 border-dashed border-gray-200 hover:border-navy-400 hover:bg-lightblue-50/50 cursor-pointer transition-colors text-sm text-gray-600"
            >
              <Upload size={18} className="text-navy-600" />
              <span>Choose PDF, JPG, PNG, or WEBP (Max 5 MB)</span>
              <input
                id="identityProofFile"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                className="sr-only"
                onChange={(e) => handleFileSelect('identityProofFile', e.target.files?.[0])}
              />
            </label>
          )}
          {fileErrors.identityProofFile && (
            <p className="mt-1 text-xs text-red-600">{fileErrors.identityProofFile}</p>
          )}
        </div>

        <div className="mb-4">
          <label className="label" htmlFor="addressProofFile">
            Upload Address Proof (Optional)
          </label>
          {uploadedFiles?.addressProofFile ? (
            <div className="flex items-center justify-between p-3 rounded-xl border border-green-200 bg-green-50 text-sm">
              <div className="flex items-center gap-2 truncate">
                <CheckCircle2 size={18} className="text-green-600 shrink-0" />
                <span className="truncate font-medium text-green-900">
                  {uploadedFiles.addressProofFile.name}
                </span>
              </div>
              <button
                type="button"
                onClick={() => clearFile('addressProofFile')}
                className="text-gray-500 hover:text-red-600 p-1"
                aria-label="Remove address proof file"
              >
                <X size={16} />
              </button>
            </div>
          ) : (
            <label
              htmlFor="addressProofFile"
              className="flex items-center justify-center gap-2 p-3.5 rounded-xl border-2 border-dashed border-gray-200 hover:border-navy-400 hover:bg-lightblue-50/50 cursor-pointer transition-colors text-sm text-gray-600"
            >
              <Upload size={18} className="text-navy-600" />
              <span>Choose PDF, JPG, PNG, or WEBP (Max 5 MB)</span>
              <input
                id="addressProofFile"
                type="file"
                accept=".pdf,.jpg,.jpeg,.png,.webp"
                className="sr-only"
                onChange={(e) => handleFileSelect('addressProofFile', e.target.files?.[0])}
              />
            </label>
          )}
          {fileErrors.addressProofFile && (
            <p className="mt-1 text-xs text-red-600">{fileErrors.addressProofFile}</p>
          )}
        </div>

        <div className="md:col-span-2 mt-2">
          <div className="bg-lightblue-50 border border-lightblue-100 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <ShieldCheck size={20} className="text-navy-700 mt-0.5 shrink-0" />
              <div>
                <h4 className="font-semibold text-navy-800 text-sm">Security &amp; Privacy Safeguard</h4>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  NOVA BANK never collects or stores full Aadhaar numbers, OTPs, debit/credit card numbers, CVVs, or banking passwords. Submitting this form does not perform real KYC verification.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FormSection>
  );
};

export default StepIdentity;
