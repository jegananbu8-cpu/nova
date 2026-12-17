import { Landmark, Users, IndianRupee } from 'lucide-react';
import Input from '../common/Input';
import Select from '../common/Select';
import FormSection from '../common/FormSection';
import {
  ACCOUNT_TYPE_OPTIONS,
  ACCOUNT_HOLDER_TYPE_OPTIONS,
  CURRENCY_OPTIONS,
  BRANCH_OPTIONS,
  MIN_INITIAL_DEPOSIT,
  MAX_INITIAL_DEPOSIT,
} from '../../utils/constants';

const StepAccount = ({ data, onChange, errors }) => {
  const info = data.accountInformation || {};
  const stepErrors = errors.accountInformation || {};

  const handleChange = (field, value) => {
    onChange('accountInformation', { [field]: value });
  };

  return (
    <FormSection
      title="Account Preferences"
      subtitle="Choose your preferred account type, branch location, initial deposit, and currency."
      icon={<Landmark size={20} />}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-6">
        <Select
          id="accountType"
          label="Account Type *"
          options={ACCOUNT_TYPE_OPTIONS}
          placeholder="Select account type"
          value={info.accountType || ''}
          error={stepErrors.accountType}
          onChange={(e) => handleChange('accountType', e.target.value)}
        />

        <Select
          id="accountHolderType"
          label="Individual or Joint Account *"
          options={ACCOUNT_HOLDER_TYPE_OPTIONS}
          placeholder="Select account holder type"
          value={info.accountHolderType || ''}
          error={stepErrors.accountHolderType}
          onChange={(e) => handleChange('accountHolderType', e.target.value)}
        />

        <Select
          id="preferredBranch"
          label="Preferred Branch *"
          options={BRANCH_OPTIONS}
          placeholder="Select branch"
          value={info.preferredBranch || ''}
          error={stepErrors.preferredBranch}
          onChange={(e) => handleChange('preferredBranch', e.target.value)}
        />

        <Select
          id="preferredCurrency"
          label="Preferred Account Currency *"
          options={CURRENCY_OPTIONS}
          placeholder="Select currency"
          value={info.preferredCurrency || 'INR'}
          error={stepErrors.preferredCurrency}
          onChange={(e) => handleChange('preferredCurrency', e.target.value)}
        />

        <div className="md:col-span-2">
          <Input
            id="initialDeposit"
            label={`Initial Deposit Amount (${info.preferredCurrency || 'INR'}) *`}
            icon={<IndianRupee size={18} />}
            type="number"
            placeholder="Minimum 1,000"
            value={info.initialDeposit || ''}
            error={stepErrors.initialDeposit}
            onChange={(e) => handleChange('initialDeposit', e.target.value)}
            min={MIN_INITIAL_DEPOSIT}
            max={MAX_INITIAL_DEPOSIT}
            helper={`Allowed range: ${MIN_INITIAL_DEPOSIT.toLocaleString('en-IN')} to ${MAX_INITIAL_DEPOSIT.toLocaleString('en-IN')}`}
          />
        </div>

        <div className="md:col-span-2">
          <div className="bg-lightblue-50 border border-lightblue-100 rounded-xl p-4">
            <div className="flex items-start gap-3">
              <Users size={20} className="text-navy-700 mt-0.5 shrink-0" />
              <div>
                <h4 className="font-semibold text-navy-800 text-sm">Account Holding Note</h4>
                <p className="text-xs sm:text-sm text-gray-600 mt-0.5">
                  In a real banking workflow, Joint Accounts require joint-holder verification. No real funds are deposited or transferred in this educational prototype.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </FormSection>
  );
};

export default StepAccount;
