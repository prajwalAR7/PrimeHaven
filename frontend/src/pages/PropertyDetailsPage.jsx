import { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, Bath, Bed, Building2, Calendar, CheckCircle, 
  Clock, Mail, MapPin, Maximize2, ShieldCheck, Share2 
} from 'lucide-react';
import StatusBadge from '../components/StatusBadge';
import LoadingSkeleton from '../components/LoadingSkeleton';
import ToastBanner from '../components/ToastBanner';
import propertyService from '../services/propertyService';
import { getPropertyImage } from '../services/demoData';

export function PropertyDetailsPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [property, setProperty] = useState(null);
  const [activeImage, setActiveImage] = useState('');
  const [availability, setAvailability] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [copiedNotification, setCopiedNotification] = useState(false);

  useEffect(() => {
    let isCurrent = true;

    async function fetchProperty() {
      setLoading(true);
      setError('');
      try {
        const data = await propertyService.getPropertyById(id);
        if (isCurrent) {
          setProperty(data);
          setActiveImage(data.image || getPropertyImage(data.id));
        }

        // Check inspection availability
        try {
          const avail = await propertyService.checkAvailability(id);
          if (isCurrent) setAvailability(avail);
        } catch {
          if (isCurrent) setAvailability({ available: true, message: 'Inspection slots available' });
        }
      } catch (err) {
        if (isCurrent) {
          setError(err.message || 'Failed to load property details.');
        }
      } finally {
        if (isCurrent) {
          setLoading(false);
        }
      }
    }

    fetchProperty();

    return () => {
      isCurrent = false;
    };
  }, [id]);

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopiedNotification(true);
      setTimeout(() => setCopiedNotification(false), 3000);
    }
  };

  if (loading) {
    return <LoadingSkeleton variant="details" />;
  }

  if (error || !property) {
    return (
      <div className="max-w-4xl mx-auto px-4 py-16 text-center space-y-4">
        <ToastBanner type="error" message={error || 'Property not found.'} />
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800 hover:text-emerald-800"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Property Inventory</span>
        </Link>
      </div>
    );
  }

  const formattedPrice = new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(property.price || 0);

  const galleryImages = property.gallery && property.gallery.length > 0
    ? property.gallery
    : [
        activeImage,
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1600&q=80',
        'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1600&q=80',
        'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=1600&q=80',
      ];

  const defaultAmenities = property.amenities || [
    'Private Heated Pool',
    'Architectural Double-Height Ceilings',
    'Automated Lutron Lighting System',
    'Sub-Zero / Wolf Gourmet Kitchen',
    'Dual Climate Zones',
    'High-Security Camera Mesh',
    'Expansive Entertainment Patio',
    'Private Gated Driveway'
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Top Breadcrumb & Share Navigation */}
      <div className="flex items-center justify-between">
        <Link
          to="/properties"
          className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-stone-600 hover:text-slate-900 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Property Inventory</span>
        </Link>

        <div className="flex items-center gap-2">
          {copiedNotification && (
            <span className="text-xs text-emerald-700 font-medium bg-emerald-50 px-2.5 py-1 rounded-md border border-emerald-200">
              Link copied!
            </span>
          )}
          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg border border-stone-200 bg-white hover:bg-stone-100 text-xs font-medium text-stone-700 transition-colors cursor-pointer"
            title="Copy URL"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
        </div>
      </div>

      {/* Title & Price Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-stone-200">
        <div className="space-y-2">
          <div className="flex items-center gap-3">
            <StatusBadge status={property.status || 'AVAILABLE'} />
            <span className="text-xs font-mono font-semibold uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 border border-stone-200">
              {property.propertyType || 'VILLA'}
            </span>
            <span className="text-xs text-stone-400 font-mono">ID: #{property.id}</span>
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold text-slate-900 tracking-tight">
            {property.title}
          </h1>

          <div className="flex items-center gap-2 text-sm text-stone-600">
            <MapPin className="w-4 h-4 text-emerald-700" />
            <span>
              {property.address}, {property.city}
            </span>
          </div>
        </div>

        <div className="lg:text-right space-y-1">
          <div className="text-xs uppercase font-semibold text-stone-400 tracking-wider">
            Offered Valuation
          </div>
          <div className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tabular-nums">
            {formattedPrice}
          </div>
          {property.agentUsername && (
            <div className="text-xs text-stone-500">
              Listing Broker: <span className="font-semibold text-slate-800">{property.agentUsername}</span>
            </div>
          )}
        </div>
      </div>

      {/* Architectural Image Gallery */}
      <div className="space-y-4">
        <div className="relative aspect-[16/9] sm:aspect-[21/9] rounded-3xl overflow-hidden bg-stone-900 shadow-md">
          <img
            src={activeImage}
            alt={property.title}
            className="w-full h-full object-cover transition-all duration-300"
          />
        </div>

        {/* Thumbnails */}
        <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
          {galleryImages.map((imgUrl, idx) => (
            <button
              key={idx}
              type="button"
              onClick={() => setActiveImage(imgUrl)}
              className={`aspect-[16/10] rounded-xl overflow-hidden border-2 transition-all cursor-pointer ${
                activeImage === imgUrl ? 'border-emerald-700 ring-2 ring-emerald-700/20' : 'border-transparent opacity-75 hover:opacity-100'
              }`}
            >
              <img src={imgUrl} alt={`Thumbnail ${idx + 1}`} className="w-full h-full object-cover" />
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Details + Sticky Action Panel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 pt-4">
        {/* Left Column: Description, Specs, Amenities */}
        <div className="lg:col-span-8 space-y-10">
          {/* Key Specs Card */}
          <div className="bg-white rounded-2xl border border-stone-200 p-6 grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div className="space-y-1 border-r border-stone-100 last:border-0">
              <div className="flex justify-center text-stone-400">
                <Bed className="w-5 h-5 text-emerald-800" />
              </div>
              <div className="text-xl font-bold font-serif text-slate-900">{property.bedrooms ?? 0}</div>
              <div className="text-xs text-stone-500 uppercase font-medium">Bedrooms</div>
            </div>

            <div className="space-y-1 border-r border-stone-100 last:border-0">
              <div className="flex justify-center text-stone-400">
                <Bath className="w-5 h-5 text-emerald-800" />
              </div>
              <div className="text-xl font-bold font-serif text-slate-900">{property.bathrooms ?? 0}</div>
              <div className="text-xs text-stone-500 uppercase font-medium">Bathrooms</div>
            </div>

            <div className="space-y-1 border-r border-stone-100 last:border-0">
              <div className="flex justify-center text-stone-400">
                <Building2 className="w-5 h-5 text-emerald-800" />
              </div>
              <div className="text-xl font-bold font-serif text-slate-900">{property.propertyType || 'Villa'}</div>
              <div className="text-xs text-stone-500 uppercase font-medium">Asset Class</div>
            </div>

            <div className="space-y-1">
              <div className="flex justify-center text-stone-400">
                <Maximize2 className="w-5 h-5 text-emerald-800" />
              </div>
              <div className="text-xl font-bold font-serif text-slate-900 tabular-nums">
                {property.sqft ? property.sqft.toLocaleString() : '5,400'}
              </div>
              <div className="text-xs text-stone-500 uppercase font-medium">Est. Sq. Ft.</div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl border border-stone-200 p-8 space-y-4">
            <h2 className="text-xl font-serif font-bold text-slate-900">
              Architectural Overview
            </h2>
            <div className="text-stone-700 leading-relaxed text-sm sm:text-base space-y-4">
              <p>{property.description}</p>
              <p className="text-stone-600 text-sm">
                Each surface and structural beam within this residence reflects premium craftsmanship, certified materials, and adherence to environmental energy performance codes.
              </p>
            </div>
          </div>

          {/* Amenities Grid */}
          <div className="bg-white rounded-2xl border border-stone-200 p-8 space-y-4">
            <h2 className="text-xl font-serif font-bold text-slate-900">
              Curated Features & Specifications
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {defaultAmenities.map((amenity, i) => (
                <div key={i} className="flex items-center gap-2.5 text-sm text-stone-700">
                  <CheckCircle className="w-4 h-4 text-emerald-700 flex-shrink-0" />
                  <span>{amenity}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Sticky Action & Inspection Card */}
        <div className="lg:col-span-4">
          <div className="sticky top-28 bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-lg space-y-6">
            <div className="space-y-1 pb-4 border-b border-stone-100">
              <div className="text-xs font-mono font-semibold uppercase tracking-wider text-emerald-800">
                Verified Availability
              </div>
              <div className="text-2xl font-serif font-bold text-slate-900 tabular-nums">
                {formattedPrice}
              </div>
              <p className="text-xs text-stone-500">
                Escrow protected • Direct inspection access
              </p>
            </div>

            {/* Availability pill */}
            <div className="bg-emerald-50 rounded-xl p-3 border border-emerald-200 text-xs text-emerald-900 flex items-center gap-2">
              <Clock className="w-4 h-4 text-emerald-700 flex-shrink-0" />
              <span>{availability?.message || 'Property open for scheduling this week'}</span>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3">
              <button
                type="button"
                onClick={() => navigate(`/schedule-visit?propertyId=${property.id}`)}
                className="w-full py-3.5 px-4 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer"
              >
                <Calendar className="w-4 h-4 text-emerald-400" />
                <span>Schedule Property Inspection</span>
              </button>

              <button
                type="button"
                onClick={() => navigate(`/inquiry?propertyId=${property.id}`)}
                className="w-full py-3.5 px-4 rounded-xl text-sm font-semibold text-slate-800 bg-stone-100 hover:bg-stone-200 border border-stone-200 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                <Mail className="w-4 h-4 text-stone-600" />
                <span>Submit Valuation Inquiry</span>
              </button>
            </div>

            {/* Broker & Platform Trust Notice */}
            <div className="pt-4 border-t border-stone-100 space-y-2 text-xs text-stone-500">
              <div className="flex items-center gap-2 font-medium text-stone-700">
                <ShieldCheck className="w-4 h-4 text-emerald-700" />
                <span>Verified by PrimeHaven Inspection Protocol</span>
              </div>
              <p className="leading-normal">
                Visits are scheduled through the load-balanced Visit Service and confirmed by certified estate advisors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default PropertyDetailsPage;
