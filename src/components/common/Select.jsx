import { forwardRef } from 'react';
import { ChevronDown } from 'lucide-react';

const Select = forwardRef(
  ({ className = '', error, label, helper, options = [], placeholder, id, ...props }, ref) => {
    return (
      <div className="mb-4">
        {label && (
          <label className="label" htmlFor={id}>
            {label}
          </label>
        )}
        <div className="relative">
          <select
            ref={ref}
            id={id}
            className={`select-field pr-10 ${
              error
                ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
                : 'border-gray-200 focus:ring-navy-500 focus:border-navy-500'
            } ${className}`}
            {...props}
          >
            {placeholder && (
              <option value="" disabled>
                {placeholder}
              </option>
            )}
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            size={18}
            className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none"
          />
        </div>
        {error && <p className="mt-1 text-xs sm:text-sm text-red-600">{error}</p>}
        {helper && !error && <p className="mt-1 text-xs sm:text-sm text-gray-500">{helper}</p>}
      </div>
    );
  }
);

Select.displayName = 'Select';
export default Select;
