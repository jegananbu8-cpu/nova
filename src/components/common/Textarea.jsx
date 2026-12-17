import { forwardRef } from 'react';

const Textarea = forwardRef(({ className, error, label, helper, rows = 4, ...props }, ref) => {
  return (
    <div className="mb-4">
      {label && <label className="label" htmlFor={props.id}>{label}</label>}
      <textarea
        ref={ref}
        rows={rows}
        className={`textarea-field ${error ? 'border-red-500 focus:ring-red-500 focus:border-red-500' : 'border-gray-200 focus:ring-navy-500 focus:border-navy-500'} ${className || ''}`}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-red-600">{error}</p>}
      {helper && !error && <p className="mt-1 text-sm text-gray-500">{helper}</p>}
    </div>
  );
});

Textarea.displayName = 'Textarea';
export default Textarea;