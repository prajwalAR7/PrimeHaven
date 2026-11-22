import { RotateCcw, Search } from 'lucide-react';

const CITIES = ['All', 'Beverly Hills', 'Manhattan', 'Aspen', 'Lake Tahoe', 'Austin', 'Miami', 'Seattle'];
const PROPERTY_TYPES = ['All', 'VILLA', 'APARTMENT', 'PENTHOUSE', 'COMMERCIAL'];
const STATUSES = ['All', 'AVAILABLE', 'PENDING', 'SOLD'];
const BEDROOM_OPTIONS = [
  { label: 'Any Beds', value: 'All' },
  { label: '1+ Beds', value: '1' },
  { label: '2+ Beds', value: '2' },
  { label: '3+ Beds', value: '3' },
  { label: '4+ Beds', value: '4' },
  { label: '5+ Beds', value: '5' },
];

export function PropertyFilters({ filters, onFilterChange, onReset, totalCount = 0 }) {
  const handleChange = (field, value) => {
    onFilterChange({
      ...filters,
      [field]: value,
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-stone-200/90 p-5 shadow-xs mb-8">
      {/* Top Search & Reset Bar */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-5 border-b border-stone-100">
        <div className="relative flex-1">
          <Search className="w-5 h-5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={filters.query || ''}
            onChange={(e) => handleChange('query', e.target.value)}
            placeholder="Search by architectural estate, city, address, or keyword..."
            className="w-full pl-11 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 placeholder-stone-400 focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-emerald-700/20 focus:border-emerald-700 transition-all"
          />
        </div>

        <div className="flex items-center gap-3 justify-between md:justify-end">
          <div className="text-xs text-stone-500 font-medium">
            Showing <span className="font-bold text-slate-900">{totalCount}</span> properties
          </div>

          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-stone-600 bg-stone-100 hover:bg-stone-200 rounded-lg transition-colors cursor-pointer"
            title="Reset all search filters"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Reset</span>
          </button>
        </div>
      </div>

      {/* Filter Selectors Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 pt-4">
        {/* City Filter */}
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
            Location
          </label>
          <select
            value={filters.city || 'All'}
            onChange={(e) => handleChange('city', e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
          >
            {CITIES.map((city) => (
              <option key={city} value={city}>
                {city === 'All' ? 'All Locations' : city}
              </option>
            ))}
          </select>
        </div>

        {/* Property Type Filter */}
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
            Type
          </label>
          <select
            value={filters.propertyType || 'All'}
            onChange={(e) => handleChange('propertyType', e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
          >
            {PROPERTY_TYPES.map((type) => (
              <option key={type} value={type}>
                {type === 'All' ? 'All Types' : type}
              </option>
            ))}
          </select>
        </div>

        {/* Status Filter */}
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
            Status
          </label>
          <select
            value={filters.status || 'All'}
            onChange={(e) => handleChange('status', e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
          >
            {STATUSES.map((status) => (
              <option key={status} value={status}>
                {status === 'All' ? 'All Statuses' : status}
              </option>
            ))}
          </select>
        </div>

        {/* Bedrooms Filter */}
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
            Bedrooms
          </label>
          <select
            value={filters.bedrooms || 'All'}
            onChange={(e) => handleChange('bedrooms', e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
          >
            {BEDROOM_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        {/* Max Price Filter */}
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
            Max Budget
          </label>
          <select
            value={filters.maxPrice || 'All'}
            onChange={(e) => handleChange('maxPrice', e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
          >
            <option value="All">Any Price</option>
            <option value="2000000">Up to $2,000,000</option>
            <option value="3500000">Up to $3,500,000</option>
            <option value="5000000">Up to $5,000,000</option>
            <option value="10000000">Up to $10,000,000</option>
          </select>
        </div>

        {/* Sort Selector */}
        <div>
          <label className="block text-[11px] font-semibold uppercase tracking-wider text-stone-500 mb-1">
            Sort By
          </label>
          <select
            value={filters.sortBy || 'newest'}
            onChange={(e) => handleChange('sortBy', e.target.value)}
            className="w-full bg-stone-50 border border-stone-200 rounded-lg px-2.5 py-2 text-xs text-slate-800 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
          >
            <option value="newest">Newest First</option>
            <option value="price_asc">Price: Low to High</option>
            <option value="price_desc">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}

export default PropertyFilters;
