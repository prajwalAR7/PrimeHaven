import { Building2, Mail, Phone, MapPin, ShieldCheck } from 'lucide-react';
import { Link } from 'react-router-dom';

const CURRENT_YEAR = 2026;

export function Footer() {
  return (
    <footer className="bg-slate-950 text-stone-300 pt-16 pb-12 border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Brand & Overview */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
                <Building2 className="w-5 h-5" />
              </div>
              <span className="text-xl font-serif font-bold text-white tracking-tight">PrimeHaven</span>
            </div>
            <p className="text-sm text-stone-400 leading-relaxed">
              Enterprise real estate listings and property inspection scheduling platform powered by reactive microservices and resilient discovery.
            </p>
            <div className="flex items-center gap-2 text-xs text-emerald-400/90 font-mono">
              <ShieldCheck className="w-4 h-4 text-emerald-500" />
              <span>JWT Authenticated Architecture</span>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-200 mb-4 font-mono">
              Platform
            </h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link to="/" className="text-stone-400 hover:text-white transition-colors">
                  Home Portfolio
                </Link>
              </li>
              <li>
                <Link to="/properties" className="text-stone-400 hover:text-white transition-colors">
                  Curated Property Listings
                </Link>
              </li>
              <li>
                <Link to="/schedule-visit" className="text-stone-400 hover:text-white transition-colors">
                  Schedule Property Inspection
                </Link>
              </li>
              <li>
                <Link to="/inquiry" className="text-stone-400 hover:text-white transition-colors">
                  Direct Inquiries & Pricing
                </Link>
              </li>
              <li>
                <Link to="/dashboard" className="text-stone-400 hover:text-white transition-colors">
                  Agent & Buyer Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Microservices Architecture */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-200 mb-4 font-mono">
              Architecture & Stack
            </h4>
            <ul className="space-y-2.5 text-sm text-stone-400">
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>API Gateway (Port 8080)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                <span>Eureka Discovery (Port 8761)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-500"></span>
                <span>Spring Cloud LoadBalancer (lb://)</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-purple-500"></span>
                <span>PostgreSQL Partitioned DBs</span>
              </li>
              <li className="flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-500"></span>
                <span>Vite 8 + React 19 + Tailwind v4</span>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-xs font-semibold uppercase tracking-wider text-stone-200 mb-4 font-mono">
              Advisory Office
            </h4>
            <div className="space-y-3 text-sm text-stone-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-stone-500 flex-shrink-0 mt-0.5" />
                <span>100 Wilshire Boulevard, Suite 1800, Santa Monica, CA</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-stone-500 flex-shrink-0" />
                <span>+1 (800) 774-6342</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-stone-500 flex-shrink-0" />
                <span>concierge@primehaven.luxury</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-stone-500">
          <div>
            &copy; {CURRENT_YEAR} PrimeHaven Enterprise Platforms. All rights reserved.
          </div>
          <div className="flex items-center gap-6">
            <span className="hover:text-stone-400 transition-colors">Privacy Policy</span>
            <span className="hover:text-stone-400 transition-colors">Terms of Inspection</span>
            <span className="hover:text-stone-400 transition-colors">Equal Housing Opportunity</span>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
