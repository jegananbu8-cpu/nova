import { forwardRef } from 'react';

const Checkbox = forwardRef(({ className = '', label, error, id, ...props }, ref) => {
  return (
    <div className={`mb-3 ${className}`}>
      <div className="flex items-start gap-2.5">
        <input
          ref={ref}
          id={id}
          type="checkbox"
          className="w-5 h-5 mt-0.5 rounded border-gray-300 text-navy-600 focus:ring-navy-500 focus:ring-2 cursor-pointer accent-navy-700 shrink-0"
          {...props}
        />
        <label htmlFor={id} className="text-sm text-gray-700 cursor-pointer select-none leading-relaxed">
          {label}
        </label>
      </div>
      {error && <p className="ml-7 mt-1 text-xs sm:text-sm text-red-600">{error}</p>}
    </div>
  );
});

Checkbox.displayName = 'Checkbox';
export default Checkbox;
