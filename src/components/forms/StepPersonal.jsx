import { User, Calendar, Users, Heart, Flag, Briefcase, ShieldCheck } from 'lucide-react';
import Input from '../common/Input';
import Select from '../common/Select';
import Checkbox from '../common/Checkbox';
import FormSection from '../common/FormSection';
import {
  GENDER_OPTIONS,
  MARITAL_STATUS_OPTIONS,
  NATIONALITY_OPTIONS,
  OCCUPATION_OPTIONS,
} from '../../utils/constants';

const StepPersonal = ({ data, onChange, errors, privacyConsent, setPrivacyConsent }) => {
  const info = data.personalInformation || {};
  const stepErrors = errors.personalInformation || {};

  const handleChange = (field, value) => {
    onChange('personalInformation', { [field]: value });
  };

  return (
    <div className="space-y-6">
      <div className="bg-lightblue-50 border border-lightblue-200 rounded-2xl p-5">
        <div className="flex items-start gap-3">
          <ShieldCheck size={22} className="text-navy-700 mt-0.5 shrink-0" />
          <div className="flex-1">
            <h4 className="font-semibold text-navy-900 text-sm sm:text-base">
              Personal Data Collection Consent
            </h4>
            <p className="text-xs sm:text-sm text-gray-600 mt-1 mb-3 leading-relaxed">
              Before entering your details, please confirm your consent to store your demonstration application data securely in Firebase for this educational prototype. No real bank account is opened.
            </p>
            <Checkbox
              id="privacyConsent"
              checked={Boolean(privacyConsent)}
              onChange={(e) => setPrivacyConsent(e.target.checked)}
              error={stepErrors.privacyConsent}
              label="I consent to provide my personal information for this NOVA BANK educational account application prototype."
            />
          </div>
        </div>
      </div>

      <FormSection
        title="Personal Information"
        subtitle="Provide your legal personal details as they appear on your identity documents."
        icon={<User size={20} />}
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
          <Input
            id="fullName"
            label="Full Name *"
            icon={<User size={18} />}
            type="text"
            placeholder="Enter your full name"
            maxLength={100}
            value={info.fullName || ''}
            error={stepErrors.fullName}
            onChange={(e) => handleChange('fullName', e.target.value)}
          />

          <Input
            id="dateOfBirth"
            label="Date of Birth *"
            icon={<Calendar size={18} />}
            type="date"
            max={new Date().toISOString().split('T')[0]}
            value={info.dateOfBirth || ''}
            error={stepErrors.dateOfBirth}
            onChange={(e) => handleChange('dateOfBirth', e.target.value)}
          />

          <Select
            id="gender"
            label="Gender *"
            options={GENDER_OPTIONS}
            placeholder="Select gender"
            value={info.gender || ''}
            error={stepErrors.gender}
            onChange={(e) => handleChange('gender', e.target.value)}
          />

          <Select
            id="maritalStatus"
            label="Marital Status *"
            options={MARITAL_STATUS_OPTIONS}
            placeholder="Select marital status"
            value={info.maritalStatus || ''}
            error={stepErrors.maritalStatus}
            onChange={(e) => handleChange('maritalStatus', e.target.value)}
          />

          <Input
            id="fathersName"
            label="Father's Name *"
            icon={<Users size={18} />}
            type="text"
            placeholder="Enter father's full name"
            maxLength={100}
            value={info.fathersName || ''}
            error={stepErrors.fathersName}
            onChange={(e) => handleChange('fathersName', e.target.value)}
          />

          <Input
            id="mothersName"
            label="Mother's Name *"
            icon={<Heart size={18} />}
            type="text"
            placeholder="Enter mother's full name"
            maxLength={100}
            value={info.mothersName || ''}
            error={stepErrors.mothersName}
            onChange={(e) => handleChange('mothersName', e.target.value)}
          />

          <Select
            id="nationality"
            label="Nationality *"
            icon={<Flag size={18} />}
            options={NATIONALITY_OPTIONS}
            placeholder="Select nationality"
            value={info.nationality || 'indian'}
            error={stepErrors.nationality}
            onChange={(e) => handleChange('nationality', e.target.value)}
          />

          <Select
            id="occupation"
            label="Occupation *"
            icon={<Briefcase size={18} />}
            options={OCCUPATION_OPTIONS}
            placeholder="Select occupation"
            value={info.occupation || ''}
            error={stepErrors.occupation}
            onChange={(e) => handleChange('occupation', e.target.value)}
          />
        </div>
      </FormSection>
    </div>
  );
};

export default StepPersonal;
