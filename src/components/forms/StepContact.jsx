import { Phone, Mail, Home, MapPin, Globe } from 'lucide-react';
import Input from '../common/Input';
import Select from '../common/Select';
import FormSection from '../common/FormSection';
import { INDIAN_STATES } from '../../utils/constants';

const StepContact = ({ data, onChange, errors }) => {
  const info = data.contactInformation || {};
  const stepErrors = errors.contactInformation || {};

  const handleChange = (field, value) => {
    onChange('contactInformation', { [field]: value });
  };

  return (
    <FormSection
      title="Contact & Address Information"
      subtitle="Enter your active communication details and current residential address."
      icon={<MapPin size={20} />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <Input
          id="mobileNumber"
          label="Mobile Number *"
          icon={<Phone size={18} />}
          type="tel"
          placeholder="10-digit mobile number"
          maxLength={10}
          value={info.mobileNumber || ''}
          error={stepErrors.mobileNumber}
          helper="10-digit Indian mobile number starting with 6, 7, 8, or 9"
          onChange={(e) => handleChange('mobileNumber', e.target.value.replace(/\D/g, ''))}
        />

        <Input
          id="emailAddress"
          label="Email Address *"
          icon={<Mail size={18} />}
          type="email"
          placeholder="name@example.com"
          maxLength={120}
          value={info.emailAddress || ''}
          error={stepErrors.emailAddress}
          onChange={(e) => handleChange('emailAddress', e.target.value)}
        />

        <div className="md:col-span-2">
          <Input
            id="doorNumberStreet"
            label="Door Number and Street *"
            icon={<Home size={18} />}
            type="text"
            placeholder="Flat / House No., Building, Street, Locality"
            maxLength={150}
            value={info.doorNumberStreet || ''}
            error={stepErrors.doorNumberStreet}
            onChange={(e) => handleChange('doorNumberStreet', e.target.value)}
          />
        </div>

        <Input
          id="city"
          label="City *"
          icon={<MapPin size={18} />}
          type="text"
          placeholder="Enter city"
          maxLength={60}
          value={info.city || ''}
          error={stepErrors.city}
          onChange={(e) => handleChange('city', e.target.value)}
        />

        <Input
          id="district"
          label="District *"
          icon={<MapPin size={18} />}
          type="text"
          placeholder="Enter district"
          maxLength={60}
          value={info.district || ''}
          error={stepErrors.district}
          onChange={(e) => handleChange('district', e.target.value)}
        />

        <Select
          id="state"
          label="State *"
          options={INDIAN_STATES}
          placeholder="Select state"
          value={info.state || ''}
          error={stepErrors.state}
          onChange={(e) => handleChange('state', e.target.value)}
        />

        <Input
          id="pincode"
          label="PIN Code *"
          icon={<MapPin size={18} />}
          type="text"
          placeholder="6-digit PIN code"
          maxLength={6}
          value={info.pincode || ''}
          error={stepErrors.pincode}
          onChange={(e) => handleChange('pincode', e.target.value.replace(/\D/g, ''))}
        />

        <Input
          id="country"
          label="Country *"
          icon={<Globe size={18} />}
          type="text"
          placeholder="Country"
          maxLength={60}
          value={info.country ?? 'India'}
          error={stepErrors.country}
          onChange={(e) => handleChange('country', e.target.value)}
        />
      </div>
    </FormSection>
  );
};

export default StepContact;
