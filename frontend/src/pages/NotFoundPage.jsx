import { Link } from 'react-router-dom';
import { Compass, ArrowLeft, Home } from 'lucide-react';

export function NotFoundPage() {
  return (
    <div className="min-h-[70vh] flex items-center justify-center px-4 py-16 text-center">
      <div className="max-w-md w-full space-y-6">
        <div className="w-16 h-16 rounded-2xl bg-stone-100 text-stone-600 flex items-center justify-center mx-auto border border-stone-200">
          <Compass className="w-8 h-8 text-stone-400 animate-spin-slow" />
        </div>

        <div className="space-y-2">
          <div className="text-xs font-mono font-bold uppercase tracking-widest text-emerald-800">
            404 Error • Path Unmapped
          </div>
          <h1 className="text-3xl font-serif font-bold text-slate-900">
            Architectural Parcel Not Found
          </h1>
          <p className="text-sm text-stone-600">
            The requested route or listing could not be resolved by the PrimeHaven application router.
          </p>
        </div>

        <div className="flex justify-center gap-3 pt-2">
          <Link
            to="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-slate-800 transition-colors"
          >
            <Home className="w-4 h-4 text-emerald-400" />
            <span>PrimeHaven Home</span>
          </Link>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-semibold text-slate-800 bg-stone-100 hover:bg-stone-200 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Browse Listings</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
