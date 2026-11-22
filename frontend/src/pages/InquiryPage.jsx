import { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Building2, CheckCircle2, 
  MessageSquare, Send, User 
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import ToastBanner from '../components/ToastBanner';
import propertyService from '../services/propertyService';
import inquiryService from '../services/inquiryService';

const INQUIRY_TYPES = [
  { value: 'PRICE_INQUIRY', label: 'Valuation & Pricing Inquiry' },
  { value: 'VISIT_REQUEST', label: 'Inspection / Visit Request' },
  { value: 'GENERAL', label: 'General Architectural / Zoning Inquiry' },
];

export function InquiryPage() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const initialPropertyId = searchParams.get('propertyId') || '';

  const [properties, setProperties] = useState([]);
  const [propertyId, setPropertyId] = useState(initialPropertyId);
  const [buyerUsername, setBuyerUsername] = useState(user?.username || 'john_doe');
  const [inquiryType, setInquiryType] = useState('PRICE_INQUIRY');
  const [message, setMessage] = useState('');

  // Optional visit bundling
  const [requestVisit, setRequestVisit] = useState(false);
  const [visitDate, setVisitDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 2);
    return d.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState('10:00 AM - 11:00 AM');

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [submittedInquiry, setSubmittedInquiry] = useState(null);

  useEffect(() => {
    async function fetchProperties() {
      try {
        const data = await propertyService.getAllProperties();
        setProperties(data);
        if (!propertyId && data.length > 0) {
          setPropertyId(String(data[0].id));
        }
      } catch (err) {
        console.error('Failed to load properties for inquiry:', err);
      }
    }
    fetchProperties();
  }, [propertyId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!propertyId) {
      setErrorMessage('Please select a target property.');
      return;
    }
    if (!buyerUsername.trim()) {
      setErrorMessage('Username is required.');
      return;
    }
    if (!message.trim()) {
      setErrorMessage('Inquiry message cannot be empty.');
      return;
    }

    setLoading(true);
    try {
      const selectedProp = properties.find((p) => String(p.id) === String(propertyId));
      const result = await inquiryService.createInquiry({
        propertyId: Number(propertyId),
        propertyTitle: selectedProp?.title || `Property #${propertyId}`,
        buyerUsername: buyerUsername.trim(),
        inquiryType,
        message: message.trim(),
        requestVisit,
        visitDate: requestVisit ? visitDate : undefined,
        timeSlot: requestVisit ? timeSlot : undefined,
      });
      setSubmittedInquiry(result);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to submit inquiry.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-800">
          Broker Consultation
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">
          Submit Valuation & Property Inquiry
        </h1>
        <p className="text-sm text-stone-600">
          Inquire directly with property representatives or bundle an automated inspection request.
        </p>
      </div>

      {errorMessage && (
        <ToastBanner type="error" message={errorMessage} onClose={() => setErrorMessage('')} />
      )}

      {submittedInquiry ? (
        <div className="bg-white rounded-3xl border border-emerald-200 p-8 sm:p-10 shadow-lg text-center space-y-6 animate-in fade-in duration-300">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-200">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              Inquiry Dispatched Successfully
            </h2>
            <p className="text-sm text-stone-600 max-w-md mx-auto">
              Your inquiry has been recorded under reference #{submittedInquiry.id} and assigned to the listing agent.
            </p>
          </div>

          {submittedInquiry.visitId && (
            <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-xs text-emerald-900 font-semibold max-w-md mx-auto">
              ✓ Automated Inspection Visit #{submittedInquiry.visitId} was created simultaneously!
            </div>
          )}

          <div className="flex justify-center gap-4 pt-2">
            <Link
              to="/dashboard"
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-xs"
            >
              View in Dashboard
            </Link>
            <button
              type="button"
              onClick={() => {
                setSubmittedInquiry(null);
                setMessage('');
                setRequestVisit(false);
              }}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-800 bg-stone-100 hover:bg-stone-200 transition-colors"
            >
              Send Another Inquiry
            </button>
          </div>
        </div>
      ) : (
        <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-xs">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Target Property */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Target Property *
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  required
                  value={propertyId}
                  onChange={(e) => setPropertyId(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
                >
                  <option value="" disabled>
                    Select a property...
                  </option>
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>
                      #{p.id} — {p.title} (${Number(p.price).toLocaleString()})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Buyer Username & Inquiry Type */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Your Username *
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    required
                    value={buyerUsername}
                    onChange={(e) => setBuyerUsername(e.target.value)}
                    placeholder="e.g. john_doe"
                    className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Inquiry Category *
                </label>
                <select
                  value={inquiryType}
                  onChange={(e) => setInquiryType(e.target.value)}
                  className="w-full px-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
                >
                  {INQUIRY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Message Area */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Confidential Message *
              </label>
              <div className="relative">
                <MessageSquare className="w-4 h-4 text-stone-400 absolute left-3.5 top-3.5" />
                <textarea
                  required
                  rows="4"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Detail your request regarding zoning, current valuations, architectural blueprints, or escrow timelines..."
                  className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:border-emerald-700"
                ></textarea>
              </div>
            </div>

            {/* Optional Visit Bundling Toggle */}
            <div className="p-4 rounded-2xl bg-stone-50 border border-stone-200 space-y-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={requestVisit}
                  onChange={(e) => setRequestVisit(e.target.checked)}
                  className="w-4 h-4 text-emerald-800 rounded border-stone-300 focus:ring-emerald-700"
                />
                <span className="text-xs font-bold text-slate-900">
                  Bundle an on-site property inspection visit with this inquiry
                </span>
              </label>

              {requestVisit && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-stone-200">
                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-stone-500 mb-1">
                      Inspection Date
                    </label>
                    <input
                      type="date"
                      value={visitDate}
                      onChange={(e) => setVisitDate(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-xs"
                    />
                  </div>
                  <div>
                    <label className="block text-[11px] font-semibold uppercase text-stone-500 mb-1">
                      Time Slot
                    </label>
                    <select
                      value={timeSlot}
                      onChange={(e) => setTimeSlot(e.target.value)}
                      className="w-full px-3 py-2 bg-white border border-stone-300 rounded-lg text-xs cursor-pointer"
                    >
                      <option value="10:00 AM - 11:00 AM">10:00 AM - 11:00 AM</option>
                      <option value="02:00 PM - 03:00 PM">02:00 PM - 03:00 PM</option>
                      <option value="04:00 PM - 05:00 PM">04:00 PM - 05:00 PM</option>
                    </select>
                  </div>
                </div>
              )}
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {loading ? (
                <span>Submitting to Inquiry Service...</span>
              ) : (
                <>
                  <Send className="w-4 h-4 text-emerald-400" />
                  <span>Transmit Inquiry</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default InquiryPage;
