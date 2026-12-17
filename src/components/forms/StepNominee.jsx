import { User, Calendar, Phone, Home, Copy } from 'lucide-react';
import Input from '../common/Input';
import Select from '../common/Select';
import Textarea from '../common/Textarea';
import FormSection from '../common/FormSection';
import { RELATIONSHIP_OPTIONS } from '../../utils/constants';

const StepNominee = ({ data, onChange, errors }) => {
  const info = data.nomineeInformation || {};
  const contact = data.contactInformation || {};
  const stepErrors = errors.nomineeInformation || {};

  const handleChange = (field, value) => {
    onChange('nomineeInformation', { [field]: value });
  };

  const copyApplicantAddress = () => {
    const parts = [
      contact.doorNumberStreet,
      contact.city,
      contact.district,
      contact.pincode ? `PIN: ${contact.pincode}` : '',
      contact.country || 'India',
    ].filter(Boolean);
    if (parts.length > 0) {
      handleChange('nomineeAddress', parts.join(', '));
    }
  };

  return (
    <FormSection
      title="Nominee Information"
      subtitle="Designate a nominee for your account application."
      icon={<User size={20} />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <Input
          id="nomineeName"
          label="Nominee Full Name *"
          icon={<User size={18} />}
          type="text"
          placeholder="Enter nominee full name"
          maxLength={100}
          value={info.nomineeName || ''}
          error={stepErrors.nomineeName}
          onChange={(e) => handleChange('nomineeName', e.target.value)}
        />

        <Select
          id="relationship"
          label="Relationship *"
          options={RELATIONSHIP_OPTIONS}
          placeholder="Select relationship"
          value={info.relationship || ''}
          error={stepErrors.relationship}
          onChange={(e) => handleChange('relationship', e.target.value)}
        />

        <Input
          id="nomineeDob"
          label="Nominee Date of Birth *"
          icon={<Calendar size={18} />}
          type="date"
          max={new Date().toISOString().split('T')[0]}
          value={info.nomineeDob || ''}
          error={stepErrors.nomineeDob}
          onChange={(e) => handleChange('nomineeDob', e.target.value)}
        />

        <Input
          id="nomineeMobile"
          label="Nominee Mobile Number *"
          icon={<Phone size={18} />}
          type="tel"
          placeholder="10-digit mobile number"
          maxLength={10}
          value={info.nomineeMobile || ''}
          error={stepErrors.nomineeMobile}
          onChange={(e) => handleChange('nomineeMobile', e.target.value.replace(/\D/g, ''))}
        />

        <div className="md:col-span-2">
          <div className="flex items-center justify-between mb-1.5">
            <label htmlFor="nomineeAddress" className="text-sm font-medium text-gray-700 flex items-center gap-1.5">
              <Home size={15} className="text-gray-400" />
              Nominee Address *
            </label>
            <button
              type="button"
              onClick={copyApplicantAddress}
              className="inline-flex items-center gap-1 text-xs font-medium text-navy-700 hover:text-navy-900 bg-lightblue-50 hover:bg-lightblue-100 px-2.5 py-1 rounded-lg transition-colors"
            >
              <Copy size={13} />
              Same as applicant address
            </button>
          </div>
          <Textarea
            id="nomineeAddress"
            rows={3}
            maxLength={200}
            placeholder="Enter complete residential address of the nominee"
            value={info.nomineeAddress || ''}
            error={stepErrors.nomineeAddress}
            onChange={(e) => handleChange('nomineeAddress', e.target.value)}
          />
        </div>
      </div>
    </FormSection>
  );
};

export default StepNominee;
