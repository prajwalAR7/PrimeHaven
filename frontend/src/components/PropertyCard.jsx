import { Bath, Bed, Calendar, ChevronRight, MapPin, Maximize2 } from 'lucide-react';
import { Link } from 'react-router-dom';
import StatusBadge from './StatusBadge';

export function PropertyCard({ property }) {
  if (!property) return null;

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price || 0);

  const displayImage = property.image || 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';

  return (
    <article className="group bg-white rounded-2xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-xl hover:border-stone-300 transition-all duration-300 flex flex-col">
      {/* Image Showcase */}
      <div className="relative aspect-[16/10] overflow-hidden bg-stone-100">
        <img
          src={displayImage}
          alt={property.title}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          loading="lazy"
          onError={(e) => {
            e.currentTarget.src = 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80';
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/60 via-transparent to-transparent opacity-80" />

        {/* Status Badge */}
        <div className="absolute top-3 left-3">
          <StatusBadge status={property.status || 'AVAILABLE'} />
        </div>

        {/* Property Type Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-xs px-2.5 py-0.5 rounded-full text-xs font-semibold text-slate-800 tracking-wider uppercase border border-white/40">
          {property.propertyType || 'ESTATE'}
        </div>

        {/* Price Overlay */}
        <div className="absolute bottom-3 left-3 right-3 flex items-baseline justify-between text-white">
          <div className="text-2xl font-serif font-bold tracking-tight tabular-nums drop-shadow-xs">
            {formattedPrice}
          </div>
          {property.agentUsername && (
            <div className="text-xs text-stone-200 font-medium">
              Rep: <span className="text-white font-mono">{property.agentUsername}</span>
            </div>
          )}
        </div>
      </div>

      {/* Details Container */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <h3 className="font-serif font-bold text-lg text-slate-900 group-hover:text-emerald-900 transition-colors line-clamp-1">
            {property.title}
          </h3>

          <div className="mt-1 flex items-center gap-1.5 text-xs text-stone-500 font-medium line-clamp-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
            <span>
              {property.address}, {property.city}
            </span>
          </div>

          <p className="mt-2.5 text-xs text-stone-600 line-clamp-2 leading-relaxed">
            {property.description || 'Modern architectural real estate asset listed through PrimeHaven platform.'}
          </p>
        </div>

        {/* Specs Bar */}
        <div className="pt-3 border-t border-stone-100 flex items-center justify-between text-xs text-stone-600 font-medium">
          <div className="flex items-center gap-1.5" title="Bedrooms">
            <Bed className="w-4 h-4 text-stone-400" />
            <span>{property.bedrooms ?? 0} Beds</span>
          </div>
          <div className="flex items-center gap-1.5" title="Bathrooms">
            <Bath className="w-4 h-4 text-stone-400" />
            <span>{property.bathrooms ?? 0} Baths</span>
          </div>
          <div className="flex items-center gap-1.5" title="Property Type">
            <Maximize2 className="w-4 h-4 text-stone-400" />
            <span>{property.propertyType || 'Villa'}</span>
          </div>
        </div>

        {/* Card Actions */}
        <div className="pt-3 border-t border-stone-100 grid grid-cols-2 gap-2">
          <Link
            to={`/properties/${property.id}`}
            className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg text-xs font-semibold text-slate-800 bg-stone-100 hover:bg-stone-200 transition-colors"
          >
            <span>View Details</span>
            <ChevronRight className="w-3.5 h-3.5 text-stone-500" />
          </Link>

          <Link
            to={`/schedule-visit?propertyId=${property.id}`}
            className="inline-flex items-center justify-center gap-1 py-2 px-3 rounded-lg text-xs font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-xs"
          >
            <Calendar className="w-3.5 h-3.5 text-emerald-400" />
            <span>Schedule Visit</span>
          </Link>
        </div>
      </div>
    </article>
  );
}

export default PropertyCard;
