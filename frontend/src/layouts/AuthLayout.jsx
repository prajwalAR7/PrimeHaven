import { Link, Outlet } from 'react-router-dom';
import { Building2, ArrowLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';

export function AuthLayout() {
  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-12 bg-white">
      {/* Visual Architectural Showcase (Desktop) */}
      <div className="hidden lg:flex lg:col-span-5 relative bg-slate-950 text-white flex-col justify-between p-12 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80"
            alt="Luxury Architecture"
            className="w-full h-full object-cover opacity-35 filter brightness-90"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-slate-950/40" />
        </div>

        {/* Top Logo */}
        <div className="relative z-10 flex items-center gap-3">
          <Link to="/" className="flex items-center gap-3 group">
            <div className="w-10 h-10 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center text-emerald-400 border border-white/10">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <div className="text-xl font-serif font-bold tracking-tight text-white">PrimeHaven</div>
              <div className="text-[10px] tracking-widest uppercase font-semibold text-stone-300">
                Enterprise Real Estate
              </div>
            </div>
          </Link>
        </div>

        {/* Quote & Value Proposition */}
        <div className="relative z-10 space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-950/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            <span>State-of-the-Art Microservices Gateway</span>
          </div>

          <blockquote className="text-2xl font-serif font-light text-stone-100 leading-snug">
            “PrimeHaven harmonizes architectural prestige with verified property inspection workflows, ensuring total certainty for high-value acquisitions.”
          </blockquote>

          <div className="space-y-3 pt-2 text-sm text-stone-300 font-medium">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Instant client-side load balancing via Spring Cloud</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Cryptographically verified JWT session management</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-400 flex-shrink-0" />
              <span>Dynamic multi-instance discovery with Netflix Eureka</span>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-stone-400 flex justify-between items-center">
          <span>&copy; 2026 PrimeHaven Platform</span>
          <span>Enterprise Edition v2.6</span>
        </div>
      </div>

      {/* Auth Content Area */}
      <div className="col-span-1 lg:col-span-7 flex flex-col justify-between p-6 sm:p-12 lg:p-16 bg-stone-50/40">
        <div>
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-xs font-semibold text-stone-500 hover:text-slate-900 transition-colors mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Return to PrimeHaven Home</span>
          </Link>
        </div>

        <div className="max-w-md w-full mx-auto my-auto py-8">
          <Outlet />
        </div>

        <div className="text-center text-xs text-stone-400 pt-8">
          Protected by enterprise-grade cryptographic validation.
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
