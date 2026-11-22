export function StatusBadge({ status }) {
  if (!status) return null;

  const normalized = String(status).toUpperCase();

  let colorClasses = 'bg-stone-100 text-stone-700 border-stone-200';

  // Property statuses
  if (normalized === 'AVAILABLE') {
    colorClasses = 'bg-emerald-50 text-emerald-800 border-emerald-200/80';
  } else if (normalized === 'PENDING') {
    colorClasses = 'bg-amber-50 text-amber-800 border-amber-200/80';
  } else if (normalized === 'SOLD') {
    colorClasses = 'bg-stone-100 text-stone-600 border-stone-300';
  }
  // Visit statuses
  else if (normalized === 'SCHEDULED') {
    colorClasses = 'bg-sky-50 text-sky-800 border-sky-200';
  } else if (normalized === 'CONFIRMED') {
    colorClasses = 'bg-emerald-50 text-emerald-800 border-emerald-200/80';
  } else if (normalized === 'COMPLETED') {
    colorClasses = 'bg-teal-50 text-teal-800 border-teal-200';
  } else if (normalized === 'CANCELLED') {
    colorClasses = 'bg-rose-50 text-rose-800 border-rose-200';
  }
  // Inquiry statuses
  else if (normalized === 'NEW') {
    colorClasses = 'bg-amber-50 text-amber-800 border-amber-200';
  } else if (normalized === 'REVIEWED') {
    colorClasses = 'bg-indigo-50 text-indigo-800 border-indigo-200';
  } else if (normalized === 'RESPONDED') {
    colorClasses = 'bg-emerald-50 text-emerald-800 border-emerald-200';
  } else if (normalized === 'CLOSED') {
    colorClasses = 'bg-stone-100 text-stone-600 border-stone-200';
  }

  return (
    <span
      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium tracking-wide border uppercase ${colorClasses}`}
    >
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current opacity-70"></span>
      {normalized}
    </span>
  );
}

export default StatusBadge;
