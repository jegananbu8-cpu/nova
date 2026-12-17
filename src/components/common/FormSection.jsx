const FormSection = ({ title, subtitle, children, icon }) => {
  return (
    <div className="form-section">
      <div className="flex items-center gap-2 mb-6">
        {icon && <span className="text-navy-600">{icon}</span>}
        <h3 className="text-lg font-semibold text-navy-800">{title}</h3>
      </div>
      {subtitle && <p className="text-sm text-gray-500 mb-6">{subtitle}</p>}
      <div className="space-y-4">{children}</div>
    </div>
  );
};

export default FormSection;