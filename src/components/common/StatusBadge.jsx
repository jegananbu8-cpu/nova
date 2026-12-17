const STATUS_CONFIG = {
  Pending: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-200' },
  'Under Review': { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-200' },
  Approved: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-200' },
  Rejected: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-200' },
};

const StatusBadge = ({ status }) => {
  const config = STATUS_CONFIG[status] || STATUS_CONFIG.Pending;

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${config.bg} ${config.text} ${config.border}`}>
      {status}
    </span>
  );
};

export default StatusBadge;