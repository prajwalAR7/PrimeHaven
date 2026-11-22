import { SearchX } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EmptyState({
  title = 'No items found',
  description = 'There are no records matching your current filter criteria or selection.',
  actionLabel = 'Reset Filters',
  actionTo,
  onAction,
  icon: Icon = SearchX,
}) {
  return (
    <div className="text-center py-16 px-4 sm:px-6 lg:px-8 bg-white/60 border border-dashed border-stone-300 rounded-2xl max-w-2xl mx-auto my-8">
      <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-stone-100 text-stone-600 mb-4 shadow-inner">
        <Icon className="w-7 h-7 text-stone-500" />
      </div>
      <h3 className="text-lg font-serif font-semibold text-slate-900 tracking-tight">{title}</h3>
      <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">{description}</p>
      <div className="mt-6 flex justify-center gap-3">
        {onAction && (
          <button
            type="button"
            onClick={onAction}
            className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-emerald-950 bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 transition-colors cursor-pointer"
          >
            {actionLabel}
          </button>
        )}
        {actionTo && (
          <Link
            to={actionTo}
            className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-lg text-white bg-slate-900 hover:bg-slate-800 transition-colors shadow-xs"
          >
            {actionLabel}
          </Link>
        )}
      </div>
    </div>
  );
}

export default EmptyState;
