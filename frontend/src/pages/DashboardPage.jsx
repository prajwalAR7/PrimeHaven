import { useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import {
  Building2, Calendar, Mail, Plus, Edit3, Trash2,
  RefreshCw, XCircle, ArrowUpRight
} from 'lucide-react';
import useAuth from '../hooks/useAuth';
import StatusBadge from '../components/StatusBadge';
import PropertyFormModal from '../components/PropertyFormModal';
import LoadingSkeleton from '../components/LoadingSkeleton';
import EmptyState from '../components/EmptyState';
import ToastBanner from '../components/ToastBanner';
import propertyService from '../services/propertyService';
import visitService from '../services/visitService';
import inquiryService from '../services/inquiryService';

export function DashboardPage() {
  const { user } = useAuth();
  const isAgent = user?.role === 'ROLE_AGENT' || user?.role === 'ROLE_ADMIN';
  const [activeTab, setActiveTab] = useState(() => (user?.role === 'ROLE_AGENT' || user?.role === 'ROLE_ADMIN' ? 'listings' : 'visits'));
  const currentTab = !isAgent && activeTab === 'listings' ? 'visits' : activeTab;

  // Listings State
  const [properties, setProperties] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [propertyToEdit, setPropertyToEdit] = useState(null);

  // Visits State
  const [visits, setVisits] = useState([]);

  // Inquiries State
  const [inquiries, setInquiries] = useState([]);

  // Loading & Feedback
  const [loading, setLoading] = useState(true);
  const [toast, setToast] = useState(null); // { type, message }

  const loadAllData = useCallback(async () => {
    setLoading(true);
    setToast(null);
    try {
      // 1. Fetch properties
      const props = await propertyService.getAllProperties();
      setProperties(props);

      // 2. Fetch visits for current user or all if agent
      const vData = await visitService.getVisits({
        buyerUsername: isAgent ? undefined : user?.username,
      });
      setVisits(vData);

      // 3. Fetch inquiries
      const inqData = await inquiryService.getInquiries({
        buyerUsername: isAgent ? undefined : user?.username,
      });
      setInquiries(inqData);
    } catch (err) {
      setToast({ type: 'error', message: err.message || 'Failed to refresh workspace data.' });
    } finally {
      setLoading(false);
    }
  }, [user, isAgent]);

  useEffect(() => {
    loadAllData();
  }, [loadAllData]);

  // Handle Property Save (Create or Update)
  const handleSaveProperty = async (propertyData, id) => {
    if (id) {
      await propertyService.updateProperty(id, propertyData);
      setToast({ type: 'success', message: `Property #${id} successfully updated.` });
    } else {
      await propertyService.createProperty(propertyData);
      setToast({ type: 'success', message: 'New property listing successfully created.' });
    }
    await loadAllData();
  };

  // Handle Property Delete
  const handleDeleteProperty = async (id) => {
    if (!window.confirm(`Are you sure you want to remove property #${id}?`)) {
      return;
    }
    try {
      await propertyService.deleteProperty(id);
      setToast({ type: 'success', message: `Property #${id} removed.` });
      await loadAllData();
    } catch (err) {
      setToast({ type: 'error', message: err.message || 'Failed to delete property.' });
    }
  };

  // Handle Visit Cancellation
  const handleCancelVisit = async (visitId) => {
    if (!window.confirm('Are you sure you want to cancel this scheduled property inspection?')) {
      return;
    }
    try {
      await visitService.cancelVisit(visitId);
      setToast({ type: 'success', message: `Visit #${visitId} marked as CANCELLED.` });
      await loadAllData();
    } catch (err) {
      setToast({ type: 'error', message: err.message || 'Failed to cancel visit.' });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      {/* 1. Header & User Summary Card */}
      <div className="bg-white rounded-3xl border border-stone-200/90 p-6 sm:p-8 shadow-xs flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="flex items-start sm:items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center text-xl font-bold font-serif shadow-xs">
            {user?.username ? user.username.charAt(0).toUpperCase() : 'U'}
          </div>
          <div>
            <div className="flex items-center gap-2.5">
              <h1 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900">
                {user?.username || 'Authenticated User'}
              </h1>
              <span className="text-xs font-mono font-semibold px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 border border-emerald-200">
                {user?.role?.replace('ROLE_', '') || 'BUYER'}
              </span>
            </div>
            <p className="text-xs sm:text-sm text-stone-500 mt-1">
              {user?.email || 'user@primehaven.luxury'} • Enterprise Workspace
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={loadAllData}
            disabled={loading}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 hover:bg-stone-100 text-xs font-semibold text-stone-700 transition-colors cursor-pointer"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            <span>Refresh Workspace</span>
          </button>

          {isAgent ? (
            <button
              type="button"
              onClick={() => {
                setPropertyToEdit(null);
                setIsModalOpen(true);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-xs cursor-pointer"
            >
              <Plus className="w-4 h-4 text-emerald-400" />
              <span>Add Property Listing</span>
            </button>
          ) : (
            <Link
              to="/properties"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-xs"
            >
              <Building2 className="w-4 h-4 text-emerald-400" />
              <span>Browse Properties</span>
            </Link>
          )}
        </div>
      </div>

      {toast && (
        <ToastBanner
          type={toast.type}
          message={toast.message}
          onClose={() => setToast(null)}
        />
      )}

      {/* Buyer Quick Action & Overview Cards */}
      {!isAgent && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <Link
            to="/properties"
            className="group p-5 bg-white rounded-2xl border border-stone-200 hover:border-emerald-500/50 hover:shadow-md transition-all space-y-2.5 block"
          >
            <div className="w-10 h-10 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Building2 className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-900 flex items-center justify-between">
              <span>Browse Listings</span>
              <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-emerald-700 transition-colors" />
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              Explore luxury villas, penthouses, and architectural estates verified by PrimeHaven.
            </p>
          </Link>

          <Link
            to="/schedule-visit"
            className="group p-5 bg-white rounded-2xl border border-stone-200 hover:border-sky-500/50 hover:shadow-md transition-all space-y-2.5 block"
          >
            <div className="w-10 h-10 rounded-xl bg-sky-50 text-sky-800 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Calendar className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-900 flex items-center justify-between">
              <span>Schedule Inspection</span>
              <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-sky-700 transition-colors" />
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              Book private in-person or virtual walkthroughs with certified luxury property specialists.
            </p>
          </Link>

          <Link
            to="/properties"
            className="group p-5 bg-white rounded-2xl border border-stone-200 hover:border-purple-500/50 hover:shadow-md transition-all space-y-2.5 block"
          >
            <div className="w-10 h-10 rounded-xl bg-purple-50 text-purple-800 flex items-center justify-center group-hover:scale-105 transition-transform">
              <Mail className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-900 flex items-center justify-between">
              <span>Valuation & Inquiries</span>
              <ArrowUpRight className="w-4 h-4 text-stone-400 group-hover:text-purple-700 transition-colors" />
            </h3>
            <p className="text-xs text-stone-500 leading-relaxed">
              Submit confidential valuation requests or inquiries directly on any PrimeHaven listing.
            </p>
          </Link>
        </div>
      )}

      {/* 2. Workspace Navigation Tabs */}
      <div className="flex items-center gap-2 border-b border-stone-200 pb-px">
        {isAgent && (
          <button
            type="button"
            onClick={() => setActiveTab('listings')}
            className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-semibold transition-all cursor-pointer ${currentTab === 'listings'
              ? 'bg-white border-x border-t border-stone-200 text-slate-900 -mb-px'
              : 'text-stone-500 hover:text-slate-800 hover:bg-stone-100/50'
              }`}
          >
            <Building2 className="w-4 h-4 text-emerald-700" />
            <span>Property Listings ({properties.length})</span>
          </button>
        )}

        <button
          type="button"
          onClick={() => setActiveTab('visits')}
          className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-semibold transition-all cursor-pointer ${currentTab === 'visits'
            ? 'bg-white border-x border-t border-stone-200 text-slate-900 -mb-px'
            : 'text-stone-500 hover:text-slate-800 hover:bg-stone-100/50'
            }`}
        >
          <Calendar className="w-4 h-4 text-sky-700" />
          <span>Scheduled Inspections ({visits.length})</span>
        </button>

        <button
          type="button"
          onClick={() => setActiveTab('inquiries')}
          className={`flex items-center gap-2 px-5 py-3 rounded-t-xl text-sm font-semibold transition-all cursor-pointer ${currentTab === 'inquiries'
            ? 'bg-white border-x border-t border-stone-200 text-slate-900 -mb-px'
            : 'text-stone-500 hover:text-slate-800 hover:bg-stone-100/50'
            }`}
        >
          <Mail className="w-4 h-4 text-purple-700" />
          <span>Valuation Inquiries ({inquiries.length})</span>
        </button>
      </div>

      {/* 3. Tab Contents */}
      {loading ? (
        <LoadingSkeleton variant="table" count={4} />
      ) : (
        <div>
          {/* TAB 1: PROPERTIES */}
          {currentTab === 'listings' && (
            <div className="space-y-4">
              {properties.length === 0 ? (
                <EmptyState
                  title="No properties published yet"
                  description="Use the button above to create and publish your first verified property listing."
                  actionLabel="+ Add New Property"
                  onAction={() => {
                    setPropertyToEdit(null);
                    setIsModalOpen(true);
                  }}
                />
              ) : (
                <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-stone-600">
                      <thead className="bg-stone-50 border-b border-stone-200 text-xs font-semibold uppercase tracking-wider text-stone-500">
                        <tr>
                          <th className="px-6 py-4">Property</th>
                          <th className="px-6 py-4">Class</th>
                          <th className="px-6 py-4">Valuation</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Listing Agent</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 font-medium">
                        {properties.map((p) => (
                          <tr key={p.id} className="hover:bg-stone-50/60 transition-colors">
                            <td className="px-6 py-4">
                              <div className="font-bold text-slate-900">{p.title}</div>
                              <div className="text-xs text-stone-400">
                                {p.address}, {p.city}
                              </div>
                            </td>
                            <td className="px-6 py-4 font-mono text-xs">{p.propertyType}</td>
                            <td className="px-6 py-4 font-serif font-bold text-slate-900 tabular-nums">
                              ${Number(p.price || 0).toLocaleString()}
                            </td>
                            <td className="px-6 py-4">
                              <StatusBadge status={p.status || 'AVAILABLE'} />
                            </td>
                            <td className="px-6 py-4 text-xs font-mono text-stone-600">
                              {p.agentUsername || 'unassigned'}
                            </td>
                            <td className="px-6 py-4 text-right space-x-2">
                              <Link
                                to={`/properties/${p.id}`}
                                className="inline-flex items-center p-1.5 text-stone-500 hover:text-slate-900 rounded-lg hover:bg-stone-100 transition-colors"
                                title="View on site"
                              >
                                <ArrowUpRight className="w-4 h-4" />
                              </Link>
                              {isAgent && (
                                <>
                                  <button
                                    type="button"
                                    onClick={() => {
                                      setPropertyToEdit(p);
                                      setIsModalOpen(true);
                                    }}
                                    className="inline-flex items-center p-1.5 text-stone-500 hover:text-emerald-800 rounded-lg hover:bg-emerald-50 transition-colors cursor-pointer"
                                    title="Edit listing"
                                  >
                                    <Edit3 className="w-4 h-4" />
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => handleDeleteProperty(p.id)}
                                    className="inline-flex items-center p-1.5 text-stone-500 hover:text-rose-700 rounded-lg hover:bg-rose-50 transition-colors cursor-pointer"
                                    title="Delete listing"
                                  >
                                    <Trash2 className="w-4 h-4" />
                                  </button>
                                </>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: VISITS */}
          {currentTab === 'visits' && (
            <div className="space-y-4">
              {visits.length === 0 ? (
                <EmptyState
                  title="No scheduled property visits"
                  description="You do not have any active or past property inspection visits recorded."
                  actionLabel="Schedule an Inspection"
                  actionTo="/schedule-visit"
                />
              ) : (
                <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-stone-600">
                      <thead className="bg-stone-50 border-b border-stone-200 text-xs font-semibold uppercase tracking-wider text-stone-500">
                        <tr>
                          <th className="px-6 py-4">Inspection ID</th>
                          <th className="px-6 py-4">Property Target</th>
                          <th className="px-6 py-4">Visitor / Buyer</th>
                          <th className="px-6 py-4">Inspection Slot</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 font-medium">
                        {visits.map((v) => (
                          <tr key={v.id} className="hover:bg-stone-50/60 transition-colors">
                            <td className="px-6 py-4 font-mono text-xs font-bold text-slate-800">
                              #{v.id}
                            </td>
                            <td className="px-6 py-4">
                              <Link
                                to={`/properties/${v.propertyId}`}
                                className="font-semibold text-slate-900 hover:text-emerald-800 flex items-center gap-1"
                              >
                                <span>{v.propertyTitle || `Property #${v.propertyId}`}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
                              </Link>
                              {v.notes && <div className="text-xs text-stone-400 line-clamp-1 mt-0.5">{v.notes}</div>}
                            </td>
                            <td className="px-6 py-4 font-mono text-xs">{v.buyerUsername}</td>
                            <td className="px-6 py-4">
                              <div className="text-xs font-semibold text-slate-800">{v.visitDate}</div>
                              <div className="text-xs text-stone-400">{v.timeSlot}</div>
                            </td>
                            <td className="px-6 py-4">
                              <StatusBadge status={v.status} />
                            </td>
                            <td className="px-6 py-4 text-right">
                              {v.status !== 'CANCELLED' && v.status !== 'COMPLETED' && (
                                <button
                                  type="button"
                                  onClick={() => handleCancelVisit(v.id)}
                                  className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-semibold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 transition-colors cursor-pointer"
                                >
                                  <XCircle className="w-3.5 h-3.5" />
                                  <span>Cancel</span>
                                </button>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 3: INQUIRIES */}
          {currentTab === 'inquiries' && (
            <div className="space-y-4">
              {inquiries.length === 0 ? (
                <EmptyState
                  title="No inquiries found"
                  description="Submit a question or confidential valuation inquiry directly on any listing."
                  actionLabel="Browse Listings"
                  actionTo="/properties"
                />
              ) : (
                <div className="bg-white rounded-2xl border border-stone-200 overflow-hidden shadow-xs">
                  <div className="overflow-x-auto">
                    <table className="w-full text-left text-sm text-stone-600">
                      <thead className="bg-stone-50 border-b border-stone-200 text-xs font-semibold uppercase tracking-wider text-stone-500">
                        <tr>
                          <th className="px-6 py-4">Inquiry ID</th>
                          <th className="px-6 py-4">Property</th>
                          <th className="px-6 py-4">Type</th>
                          <th className="px-6 py-4">Client Message</th>
                          <th className="px-6 py-4">Status</th>
                          <th className="px-6 py-4">Submitted</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-stone-100 font-medium">
                        {inquiries.map((inq) => (
                          <tr key={inq.id} className="hover:bg-stone-50/60 transition-colors">
                            <td className="px-6 py-4 font-mono text-xs font-bold text-slate-800">
                              #{inq.id}
                            </td>
                            <td className="px-6 py-4">
                              <Link
                                to={`/properties/${inq.propertyId}`}
                                className="font-semibold text-slate-900 hover:text-emerald-800 flex items-center gap-1"
                              >
                                <span>{inq.propertyTitle || `Property #${inq.propertyId}`}</span>
                                <ArrowUpRight className="w-3.5 h-3.5 text-stone-400" />
                              </Link>
                              <div className="text-xs font-mono text-stone-400">by {inq.buyerUsername}</div>
                            </td>
                            <td className="px-6 py-4 font-mono text-xs">
                              <span className="px-2 py-0.5 rounded bg-stone-100 text-stone-700">
                                {inq.inquiryType}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-xs text-stone-700 max-w-sm">
                              <p className="line-clamp-2">{inq.message}</p>
                              {inq.visitId && (
                                <span className="inline-block mt-1 text-[10px] text-emerald-800 bg-emerald-50 px-1.5 py-0.5 rounded">
                                  Includes Linked Visit #{inq.visitId}
                                </span>
                              )}
                            </td>
                            <td className="px-6 py-4">
                              <StatusBadge status={inq.status} />
                            </td>
                            <td className="px-6 py-4 text-xs text-stone-400">
                              {inq.createdAt ? new Date(inq.createdAt).toLocaleDateString() : 'Recent'}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}

      {/* Property Form Modal (Only for Agents) */}
      {isAgent && isModalOpen && (
        <PropertyFormModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          propertyToEdit={propertyToEdit}
          onSave={handleSaveProperty}
        />
      )}
    </div>
  );
}

export default DashboardPage;
