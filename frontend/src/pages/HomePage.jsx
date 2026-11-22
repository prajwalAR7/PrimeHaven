import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowRight, Building, Calendar, CheckCircle, ChevronRight, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import PropertyCard from '../components/PropertyCard';
import LoadingSkeleton from '../components/LoadingSkeleton';
import propertyService from '../services/propertyService';

export function HomePage() {
  const navigate = useNavigate();
  const [featuredProperties, setFeaturedProperties] = useState([]);
  const [loading, setLoading] = useState(true);

  // Quick Hero Search State
  const [searchCity, setSearchCity] = useState('All');
  const [searchType, setSearchType] = useState('All');
  const [searchMaxPrice, setSearchMaxPrice] = useState('All');

  useEffect(() => {
    async function fetchFeatured() {
      try {
        const properties = await propertyService.getAllProperties();
        setFeaturedProperties(properties.slice(0, 3));
      } catch (err) {
        console.error('Failed to load featured properties:', err);
      } finally {
        setLoading(false);
      }
    }
    fetchFeatured();
  }, []);

  const handleHeroSearch = (e) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (searchCity !== 'All') params.set('city', searchCity);
    if (searchType !== 'All') params.set('propertyType', searchType);
    if (searchMaxPrice !== 'All') params.set('maxPrice', searchMaxPrice);
    navigate(`/properties?${params.toString()}`);
  };

  return (
    <div className="space-y-24 pb-20">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[85vh] flex items-center justify-center bg-slate-950 text-white overflow-hidden pt-12 pb-20">
        {/* Architectural Background */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=2000&q=85"
            alt="PrimeHaven Luxury Architecture"
            className="w-full h-full object-cover opacity-35 scale-105 animate-in fade-in duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/50 to-slate-950/60" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-8">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-emerald-300 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-emerald-400" />
            <span>Enterprise Real Estate & Property Inspection Scheduling</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-6xl lg:text-7xl font-serif font-bold tracking-tight text-white max-w-5xl mx-auto leading-[1.1]">
            Architectural distinction. Verified inspection certainty.
          </h1>

          {/* Subtitle */}
          <p className="text-lg sm:text-xl text-stone-300 max-w-2xl mx-auto font-light leading-relaxed">
            Discover premier luxury estates, schedule seamless physical inspections, and submit direct inquiries across our resilient microservices platform.
          </p>

          {/* Working Hero Search Bar */}
          <form
            onSubmit={handleHeroSearch}
            className="max-w-4xl mx-auto bg-white/95 backdrop-blur-md p-3 sm:p-4 rounded-2xl shadow-2xl border border-white/30 text-slate-900 grid grid-cols-1 sm:grid-cols-4 gap-3 text-left"
          >
            {/* Location selector */}
            <div className="px-3 py-1 sm:border-r border-stone-200">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-0.5">
                Location
              </label>
              <select
                value={searchCity}
                onChange={(e) => setSearchCity(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-hidden cursor-pointer"
              >
                <option value="All">All Regions</option>
                <option value="Beverly Hills">Beverly Hills</option>
                <option value="Manhattan">Manhattan</option>
                <option value="Aspen">Aspen</option>
                <option value="Lake Tahoe">Lake Tahoe</option>
                <option value="Austin">Austin</option>
              </select>
            </div>

            {/* Property Type */}
            <div className="px-3 py-1 sm:border-r border-stone-200">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-0.5">
                Property Class
              </label>
              <select
                value={searchType}
                onChange={(e) => setSearchType(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-hidden cursor-pointer"
              >
                <option value="All">All Classes</option>
                <option value="VILLA">Villas & Estates</option>
                <option value="PENTHOUSE">Sky Penthouses</option>
                <option value="APARTMENT">Modern Lofts</option>
                <option value="COMMERCIAL">Commercial Hubs</option>
              </select>
            </div>

            {/* Price Budget */}
            <div className="px-3 py-1 sm:border-r border-stone-200">
              <label className="block text-[11px] font-bold uppercase tracking-wider text-stone-500 mb-0.5">
                Maximum Budget
              </label>
              <select
                value={searchMaxPrice}
                onChange={(e) => setSearchMaxPrice(e.target.value)}
                className="w-full bg-transparent text-sm font-semibold text-slate-900 focus:outline-hidden cursor-pointer"
              >
                <option value="All">Any Budget</option>
                <option value="2500000">Up to $2,500,000</option>
                <option value="4000000">Up to $4,000,000</option>
                <option value="6000000">Up to $6,000,000</option>
                <option value="10000000">Up to $10,000,000</option>
              </select>
            </div>

            {/* Submit CTA */}
            <div className="flex items-center">
              <button
                type="submit"
                className="w-full h-full min-h-[46px] rounded-xl bg-slate-900 hover:bg-emerald-950 text-white font-medium text-sm transition-colors flex items-center justify-center gap-2 cursor-pointer shadow-md"
              >
                <span>Search Properties</span>
                <ArrowRight className="w-4 h-4 text-emerald-400" />
              </button>
            </div>
          </form>

          {/* Quick Stats Pill */}
          <div className="flex flex-wrap items-center justify-center gap-8 pt-4 text-xs font-medium text-stone-300">
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>100% Verified Structural Data</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Real-Time Inspection Slot Locking</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-emerald-400" />
              <span>Load-Balanced Reactive Gateway</span>
            </div>
          </div>
        </div>
      </section>

      {/* 2. FEATURED PROPERTIES SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 pb-4 border-b border-stone-200">
          <div>
            <div className="text-xs font-semibold font-mono uppercase tracking-widest text-emerald-800 mb-1">
              Prime Portfolio
            </div>
            <h2 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
              Featured Architectural Residences
            </h2>
          </div>
          <Link
            to="/properties"
            className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-900 hover:text-emerald-700 transition-colors"
          >
            <span>Explore All Properties</span>
            <ChevronRight className="w-4 h-4" />
          </Link>
        </div>

        {loading ? (
          <LoadingSkeleton count={3} />
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProperties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </section>

      {/* 3. PLATFORM CAPABILITIES */}
      <section className="bg-stone-100/70 border-y border-stone-200/80 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
            <span className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-800">
              Enterprise Grade Protocols
            </span>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900">
              Complete Lifecycle Property Operations
            </h2>
            <p className="text-sm text-stone-600 leading-relaxed">
              PrimeHaven coordinates listings, physical inspections, and confidential inquiries through discrete Spring Boot microservices backed by Netflix Eureka discovery.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-xs space-y-4 hover:border-emerald-700/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
                <Building className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-slate-900">
                Verified Architectural Listings
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Comprehensive property documentation including square footage, zoning classifications, curated high-res galleries, and active listing statuses.
              </p>
              <Link
                to="/properties"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-emerald-800 hover:text-emerald-950 uppercase tracking-wider"
              >
                <span>Browse Inventory</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Card 2 */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-xs space-y-4 hover:border-emerald-700/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-sky-50 text-sky-800 flex items-center justify-center">
                <Calendar className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-slate-900">
                Instant Inspection Scheduling
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Direct integration with Visit Service. Select available dates and preferred inspection time windows with immediate status confirmation.
              </p>
              <Link
                to="/schedule-visit"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-sky-800 hover:text-sky-950 uppercase tracking-wider"
              >
                <span>Schedule Now</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            {/* Card 3 */}
            <div className="bg-white p-8 rounded-2xl border border-stone-200 shadow-xs space-y-4 hover:border-emerald-700/40 transition-colors">
              <div className="w-12 h-12 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center">
                <ShieldCheck className="w-6 h-6" />
              </div>
              <h3 className="font-serif font-bold text-xl text-slate-900">
                Direct Inquiries & In-Flight Visits
              </h3>
              <p className="text-sm text-stone-600 leading-relaxed">
                Submit private valuation questions, tax inquiries, or automated visit-request bundling directly to the listed listing broker.
              </p>
              <Link
                to="/inquiry"
                className="inline-flex items-center gap-1.5 text-xs font-bold text-purple-800 hover:text-purple-950 uppercase tracking-wider"
              >
                <span>Submit Inquiry</span>
                <ChevronRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CALL TO ACTION SECTION */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-slate-900 rounded-3xl p-8 sm:p-14 text-white relative overflow-hidden flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="relative z-10 space-y-4 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-900/60 border border-emerald-500/30 text-emerald-300 text-xs font-mono">
              <Layers className="w-3.5 h-3.5" />
              <span>Multi-Instance Production Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-serif font-bold tracking-tight">
              Ready to schedule an exclusive architectural viewing?
            </h2>
            <p className="text-stone-300 text-sm leading-relaxed">
              Create an account or sign in to track your property inspections, manage confidential inquiries, and publish new luxury listings.
            </p>
          </div>

          <div className="relative z-10 flex flex-col sm:flex-row gap-3 w-full sm:w-auto flex-shrink-0">
            <Link
              to="/properties"
              className="px-6 py-3.5 rounded-xl text-center text-sm font-semibold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors shadow-lg"
            >
              Browse Listings
            </Link>
            <Link
              to="/register"
              className="px-6 py-3.5 rounded-xl text-center text-sm font-semibold bg-white/10 hover:bg-white/20 text-white border border-white/20 transition-colors"
            >
              Create Account
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
