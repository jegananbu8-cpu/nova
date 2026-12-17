import { AlertCircle, AlertTriangle, CheckCircle, Info } from 'lucide-react';

const ICON_MAP = {
  error: AlertCircle,
  warning: AlertTriangle,
  success: CheckCircle,
  info: Info,
};

const ALERT_COLORS = {
  error: 'bg-red-50 border-red-200 text-red-800',
  warning: 'bg-amber-50 border-amber-200 text-amber-800',
  success: 'bg-green-50 border-green-200 text-green-800',
  info: 'bg-blue-50 border-blue-200 text-blue-800',
};

const Alert = ({ type = 'info', message, title, dismissible, onDismiss }) => {
  const Icon = ICON_MAP[type] || Info;
  const colorClass = ALERT_COLORS[type] || ALERT_COLORS.info;

  return (
    <div className={`rounded-xl p-4 flex items-start gap-3 border ${colorClass} animate-fade-in`}>
      <div className="flex-shrink-0 mt-0.5">
        <Icon size={20} />
      </div>
      <div className="flex-1">
        {title && <h4 className="font-semibold text-sm">{title}</h4>}
        <p className="text-sm mt-0.5">{message}</p>
      </div>
      {dismissible && onDismiss && (
        <button
          onClick={onDismiss}
          className="ml-2 flex-shrink-0 opacity-50 hover:opacity-100 transition-opacity p-1"
          aria-label="Dismiss alert"
        >
          <span className="sr-only">Dismiss</span>
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      )}
    </div>
  );
};

export default Alert;