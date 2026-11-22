export function LoadingSkeleton({ variant = 'card', count = 3 }) {
  if (variant === 'details') {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 animate-pulse">
        <div className="h-8 bg-stone-200 rounded w-1/3 mb-4"></div>
        <div className="h-4 bg-stone-200 rounded w-1/4 mb-8"></div>
        <div className="h-96 bg-stone-200 rounded-2xl mb-8"></div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            <div className="h-6 bg-stone-200 rounded w-1/2"></div>
            <div className="h-24 bg-stone-200 rounded"></div>
            <div className="h-12 bg-stone-200 rounded"></div>
          </div>
          <div className="h-64 bg-stone-200 rounded-2xl"></div>
        </div>
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className="space-y-4 animate-pulse">
        {[...Array(count)].map((_, i) => (
          <div key={i} className="h-16 bg-stone-100 rounded-xl border border-stone-200/60 p-4 flex items-center justify-between">
            <div className="w-1/3 h-4 bg-stone-200 rounded"></div>
            <div className="w-1/4 h-4 bg-stone-200 rounded"></div>
            <div className="w-16 h-6 bg-stone-200 rounded-full"></div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[...Array(count)].map((_, i) => (
        <div
          key={i}
          className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-xs animate-pulse"
        >
          <div className="h-64 bg-stone-200"></div>
          <div className="p-6 space-y-4">
            <div className="flex justify-between items-center">
              <div className="h-4 bg-stone-200 rounded w-1/4"></div>
              <div className="h-5 bg-stone-200 rounded-full w-20"></div>
            </div>
            <div className="h-6 bg-stone-200 rounded w-3/4"></div>
            <div className="h-4 bg-stone-200 rounded w-1/2"></div>
            <div className="pt-4 border-t border-stone-100 flex justify-between items-center">
              <div className="h-6 bg-stone-200 rounded w-1/3"></div>
              <div className="h-8 bg-stone-200 rounded w-24"></div>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default LoadingSkeleton;
