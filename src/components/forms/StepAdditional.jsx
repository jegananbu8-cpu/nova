import {
  CreditCard,
  Monitor,
  Smartphone,
  MessageCircle,
  FileText,
  Send,
  Check,
  Sparkles,
} from 'lucide-react';
import FormSection from '../common/FormSection';
import { ADDITIONAL_SERVICES_OPTIONS } from '../../utils/constants';

const ICON_MAP = {
  CreditCard,
  Monitor,
  Smartphone,
  MessageCircle,
  FileText,
  Send,
};

const SERVICE_DESCRIPTIONS = {
  debit_card: 'Contactless RuPay / Visa debit card for ATM and online payments',
  internet_banking: '24/7 web portal for NEFT, RTGS, IMPS, and statements',
  mobile_banking: 'NOVA Bank mobile app with biometric access',
  sms_alerts: 'Instant transaction & security alerts on your mobile',
  cheque_book: 'Personalized 25-leaf cheque book delivered to your address',
  upi_services: 'Instant UPI ID & QR payments across India',
};

const StepAdditional = ({ data, onChange }) => {
  const selectedServices = Array.isArray(data.additionalServices) ? data.additionalServices : [];

  const handleToggle = (value) => {
    const newSelection = selectedServices.includes(value)
      ? selectedServices.filter((s) => s !== value)
      : [...selectedServices, value];
    onChange('additionalServices', newSelection);
  };

  return (
    <FormSection
      title="Additional Banking Services"
      subtitle="Select the digital and card services you would like enabled with your account."
      icon={<Sparkles size={20} />}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ADDITIONAL_SERVICES_OPTIONS.map((service) => {
          const Icon = ICON_MAP[service.icon] || CreditCard;
          const isSelected = selectedServices.includes(service.value);
          return (
            <button
              key={service.value}
              type="button"
              onClick={() => handleToggle(service.value)}
              role="checkbox"
              aria-checked={isSelected}
              className={`text-left p-5 rounded-2xl border transition-all duration-200 flex flex-col justify-between ${
                isSelected
                  ? 'border-navy-600 bg-lightblue-50/80 ring-2 ring-navy-600 shadow-sm'
                  : 'border-gray-200 bg-white hover:border-navy-300 hover:bg-gray-50/50'
              }`}
            >
              <div className="flex items-start justify-between w-full mb-3">
                <div
                  className={`w-11 h-11 rounded-xl flex items-center justify-center transition-colors ${
                    isSelected ? 'bg-navy-700 text-white' : 'bg-lightblue-50 text-navy-700'
                  }`}
                >
                  <Icon size={20} />
                </div>
                <div
                  className={`w-6 h-6 rounded-full flex items-center justify-center border transition-colors ${
                    isSelected
                      ? 'bg-navy-700 border-navy-700 text-white'
                      : 'border-gray-300 bg-white'
                  }`}
                >
                  {isSelected && <Check size={14} />}
                </div>
              </div>
              <div>
                <h4 className="font-semibold text-navy-900 text-sm sm:text-base">{service.label}</h4>
                <p className="text-xs text-gray-500 mt-1 leading-relaxed">
                  {SERVICE_DESCRIPTIONS[service.value]}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </FormSection>
  );
};

export default StepAdditional;
