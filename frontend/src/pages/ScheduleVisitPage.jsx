import { useState, useEffect, useMemo } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { 
  Calendar, Clock, CheckCircle2, Building2, User, 
  FileText, ShieldCheck, ArrowRight 
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import ToastBanner from '../components/ToastBanner';
import propertyService from '../services/propertyService';
import visitService from '../services/visitService';

const TIME_SLOTS = [
  '09:00 AM - 10:00 AM',
  '10:00 AM - 11:00 AM',
  '11:00 AM - 12:00 PM',
  '01:00 PM - 02:00 PM',
  '02:00 PM - 03:00 PM',
  '03:00 PM - 04:00 PM',
  '04:00 PM - 05:00 PM',
];

export function ScheduleVisitPage() {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();

  const initialPropertyId = searchParams.get('propertyId') || '';

  const [properties, setProperties] = useState([]);
  const [selectedPropertyId, setSelectedPropertyId] = useState(initialPropertyId);
  const [visitDate, setVisitDate] = useState(() => {
    // Tomorrow as default
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toISOString().split('T')[0];
  });
  const [timeSlot, setTimeSlot] = useState(TIME_SLOTS[1]);
  const [buyerUsername, setBuyerUsername] = useState(user?.username || 'john_doe');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successBooking, setSuccessBooking] = useState(null);

  // Minimum date allowed is today
  const minDate = useMemo(() => new Date().toISOString().split('T')[0], []);

  useEffect(() => {
    async function fetchProperties() {
      try {
        const data = await propertyService.getAllProperties();
        setProperties(data);
        if (!selectedPropertyId && data.length > 0) {
          setSelectedPropertyId(String(data[0].id));
        }
      } catch (err) {
        console.error('Failed to load property list for scheduling:', err);
      }
    }
    fetchProperties();
  }, [selectedPropertyId]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!selectedPropertyId) {
      setErrorMessage('Please select a target property.');
      return;
    }
    if (!buyerUsername.trim()) {
      setErrorMessage('Buyer username is required.');
      return;
    }
    if (!visitDate) {
      setErrorMessage('Please select an inspection date.');
      return;
    }
    if (!timeSlot) {
      setErrorMessage('Please select a time slot.');
      return;
    }

    setLoading(true);
    try {
      const result = await visitService.scheduleVisit({
        propertyId: selectedPropertyId,
        buyerUsername: buyerUsername.trim(),
        visitDate,
        timeSlot,
        notes: notes.trim(),
      });
      setSuccessBooking(result);
    } catch (err) {
      setErrorMessage(err.message || 'Failed to confirm inspection schedule.');
    } finally {
      setLoading(false);
    }
  };

  const selectedProperty = properties.find((p) => String(p.id) === String(selectedPropertyId));

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* Page Header */}
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <div className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-800">
          Inspection Protocol
        </div>
        <h1 className="text-3xl sm:text-4xl font-serif font-bold text-slate-900 tracking-tight">
          Schedule Property Inspection
        </h1>
        <p className="text-sm text-stone-600">
          Coordinate an on-site physical inspection with licensed estate specialists.
        </p>
      </div>

      {errorMessage && (
        <ToastBanner type="error" message={errorMessage} onClose={() => setErrorMessage('')} />
      )}

      {/* Confirmation State */}
      {successBooking ? (
        <div className="bg-white rounded-3xl border border-emerald-200 p-8 sm:p-10 shadow-lg text-center space-y-6 animate-in fade-in duration-300">
          <div className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-800 flex items-center justify-center mx-auto border border-emerald-200">
            <CheckCircle2 className="w-8 h-8 text-emerald-600" />
          </div>

          <div className="space-y-2">
            <h2 className="text-2xl font-serif font-bold text-slate-900">
              Inspection Visit Confirmed
            </h2>
            <p className="text-sm text-stone-600 max-w-md mx-auto">
              Your visit request for{' '}
              <span className="font-semibold text-slate-900">
                {selectedProperty?.title || `Property #${successBooking.propertyId}`}
              </span>{' '}
              has been registered with ID #{successBooking.id}.
            </p>
          </div>

          <div className="bg-stone-50 rounded-2xl p-5 border border-stone-200 max-w-md mx-auto text-left text-xs space-y-2 font-medium text-stone-700">
            <div className="flex justify-between">
              <span className="text-stone-500">Inspection Date:</span>
              <span className="font-bold text-slate-900">{successBooking.visitDate}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Time Window:</span>
              <span className="font-bold text-slate-900">{successBooking.timeSlot}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Visitor Account:</span>
              <span className="font-mono text-slate-900">{successBooking.buyerUsername}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-stone-500">Booking Status:</span>
              <span className="font-semibold text-emerald-700">{successBooking.status || 'SCHEDULED'}</span>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-3 pt-2">
            <Link
              to="/dashboard"
              className="px-6 py-3 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-xs flex items-center justify-center gap-2"
            >
              <span>View in Dashboard</span>
              <ArrowRight className="w-4 h-4 text-emerald-400" />
            </Link>
            <button
              type="button"
              onClick={() => {
                setSuccessBooking(null);
                setNotes('');
              }}
              className="px-6 py-3 rounded-xl text-sm font-semibold text-slate-800 bg-stone-100 hover:bg-stone-200 transition-colors"
            >
              Schedule Another Visit
            </button>
          </div>
        </div>
      ) : (
        /* Form State */
        <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-10 shadow-xs">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Property Selector */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Target Property *
              </label>
              <div className="relative">
                <Building2 className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <select
                  required
                  value={selectedPropertyId}
                  onChange={(e) => setSelectedPropertyId(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
                >
                  <option value="" disabled>
                    Choose property from portfolio...
                  </option>
                  {properties.map((p) => (
                    <option key={p.id} value={p.id}>
                      #{p.id} — {p.title} ({p.city}) — ${Number(p.price).toLocaleString()}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Selected Property Preview Banner */}
            {selectedProperty && (
              <div className="bg-stone-50 rounded-xl p-4 border border-stone-200 flex items-center justify-between text-xs">
                <div>
                  <div className="font-bold text-slate-900">{selectedProperty.title}</div>
                  <div className="text-stone-500">
                    {selectedProperty.address}, {selectedProperty.city}
                  </div>
                </div>
                <div className="text-right">
                  <div className="font-serif font-bold text-slate-900 text-sm tabular-nums">
                    ${Number(selectedProperty.price).toLocaleString()}
                  </div>
                  <div className="text-emerald-700 font-semibold">{selectedProperty.status}</div>
                </div>
              </div>
            )}

            {/* Date & Time Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Inspection Date *
                </label>
                <div className="relative">
                  <Calendar className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="date"
                    required
                    min={minDate}
                    value={visitDate}
                    onChange={(e) => setVisitDate(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                  Preferred Time Slot *
                </label>
                <div className="relative">
                  <Clock className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <select
                    required
                    value={timeSlot}
                    onChange={(e) => setTimeSlot(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 font-medium focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
                  >
                    {TIME_SLOTS.map((slot) => (
                      <option key={slot} value={slot}>
                        {slot}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
            </div>

            {/* Visitor Identity */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Visitor Account / Username *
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

            {/* Inspection Notes */}
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-stone-600 mb-1.5">
                Inspection Special Instructions & Focus Areas
              </label>
              <div className="relative">
                <FileText className="w-4 h-4 text-stone-400 absolute left-3.5 top-3" />
                <textarea
                  rows="3"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Bringing structural architect, reviewing HVAC mechanical specs and shoreline seawall..."
                  className="w-full pl-10 pr-4 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm text-slate-900 focus:bg-white focus:outline-hidden focus:border-emerald-700"
                ></textarea>
              </div>
            </div>

            {/* Protocol Notice */}
            <div className="p-4 rounded-xl bg-emerald-50/70 border border-emerald-200 text-xs text-emerald-950 flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-emerald-700 flex-shrink-0 mt-0.5" />
              <span>
                By scheduling, your request is dispatched directly to PrimeHaven Visit Service and reserved against conflicting schedules.
              </span>
            </div>

            {/* Submit CTA */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-4 px-6 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-md flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70"
            >
              {loading ? (
                <span>Confirming Booking with Visit Service...</span>
              ) : (
                <>
                  <Calendar className="w-4 h-4 text-emerald-400" />
                  <span>Confirm Inspection Schedule</span>
                </>
              )}
            </button>
          </form>
        </div>
      )}
    </div>
  );
}

export default ScheduleVisitPage;
