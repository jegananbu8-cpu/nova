import { forwardRef } from 'react';

const Input = forwardRef(({ className = '', error, label, helper, icon, id, ...props }, ref) => {
  return (
    <div className="mb-4">
      {label && (
        <label className="label" htmlFor={id}>
          {label}
        </label>
      )}
      <div className="relative">
        {icon && (
          <div className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400 pointer-events-none">
            {icon}
          </div>
        )}
        <input
          ref={ref}
          id={id}
          className={`input-field ${icon ? 'pl-10' : ''} ${
            error
              ? 'border-red-500 focus:ring-red-500 focus:border-red-500'
              : 'border-gray-200 focus:ring-navy-500 focus:border-navy-500'
          } ${className}`}
          {...props}
        />
      </div>
      {error && <p className="mt-1 text-xs sm:text-sm text-red-600">{error}</p>}
      {helper && !error && <p className="mt-1 text-xs sm:text-sm text-gray-500">{helper}</p>}
    </div>
  );
});

Input.displayName = 'Input';
export default Input;
