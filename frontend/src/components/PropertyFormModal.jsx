import { useState, useEffect } from 'react';
import { Building2, X } from 'lucide-react';
import useAuth from '../hooks/useAuth';
import ToastBanner from './ToastBanner';

export function PropertyFormModal({ isOpen, onClose, propertyToEdit, onSave }) {
  const { user } = useAuth();
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    address: '',
    city: '',
    price: '',
    propertyType: 'VILLA',
    status: 'AVAILABLE',
    bedrooms: 3,
    bathrooms: 3,
    agentUsername: '',
  });

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    if (propertyToEdit) {
      setFormData({
        title: propertyToEdit.title || '',
        description: propertyToEdit.description || '',
        address: propertyToEdit.address || '',
        city: propertyToEdit.city || '',
        price: propertyToEdit.price != null ? String(propertyToEdit.price) : '',
        propertyType: propertyToEdit.propertyType || 'VILLA',
        status: propertyToEdit.status || 'AVAILABLE',
        bedrooms: propertyToEdit.bedrooms ?? 3,
        bathrooms: propertyToEdit.bathrooms ?? 3,
        agentUsername: propertyToEdit.agentUsername || '',
      });
    } else {
      setFormData({
        title: '',
        description: '',
        address: '',
        city: '',
        price: '',
        propertyType: 'VILLA',
        status: 'AVAILABLE',
        bedrooms: 3,
        bathrooms: 3,
        agentUsername: '',
      });
    }
    setErrorMessage('');
  }, [propertyToEdit, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Form validation
    if (!formData.title.trim()) {
      setErrorMessage('Property title is required.');
      return;
    }
    if (!formData.address.trim()) {
      setErrorMessage('Street address is required.');
      return;
    }
    if (!formData.city.trim()) {
      setErrorMessage('City is required.');
      return;
    }
    const numericPrice = parseFloat(formData.price);
    if (isNaN(numericPrice) || numericPrice <= 0) {
      setErrorMessage('Price must be a valid positive number.');
      return;
    }

    setLoading(true);
    try {
      const payload = {
        title: formData.title.trim(),
        description: formData.description.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        price: numericPrice,
        propertyType: formData.propertyType,
        status: formData.status,
        bedrooms: parseInt(formData.bedrooms, 10) || 0,
        bathrooms: parseInt(formData.bathrooms, 10) || 0,
        agentUsername: formData.agentUsername.trim() || user?.username || '',
      };

      await onSave(payload, propertyToEdit?.id);
      onClose();
    } catch (err) {
      setErrorMessage(err.message || 'Failed to submit property listing.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-slate-950/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-2xl w-full border border-stone-200 shadow-2xl overflow-hidden animate-in fade-in duration-200">
        {/* Header */}
        <div className="px-6 py-5 border-b border-stone-100 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-50 text-emerald-800 flex items-center justify-center">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-serif font-bold text-lg text-slate-900">
                {propertyToEdit ? 'Edit Property Listing' : 'Create New Property Listing'}
              </h3>
              <p className="text-xs text-stone-500">
                {propertyToEdit ? `Updating ID #${propertyToEdit.id}` : 'Publish luxury listing to PrimeHaven platform'}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="text-stone-400 hover:text-stone-600 p-1.5 rounded-lg hover:bg-stone-100 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4 max-h-[80vh] overflow-y-auto">
          {errorMessage && <ToastBanner type="error" message={errorMessage} onClose={() => setErrorMessage('')} />}

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Property Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={(e) => setFormData({ ...formData, title: e.target.value })}
              placeholder="e.g. The Glass Pavilion & Botanical Estate"
              className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Street Address *
              </label>
              <input
                type="text"
                required
                value={formData.address}
                onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                placeholder="e.g. 1042 Ocean Crest Blvd"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                City *
              </label>
              <input
                type="text"
                required
                value={formData.city}
                onChange={(e) => setFormData({ ...formData, city: e.target.value })}
                placeholder="e.g. Beverly Hills"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Price (USD) *
              </label>
              <input
                type="number"
                required
                min="1000"
                step="1000"
                value={formData.price}
                onChange={(e) => setFormData({ ...formData, price: e.target.value })}
                placeholder="e.g. 2850000"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700 tabular-nums"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Property Type *
              </label>
              <select
                value={formData.propertyType}
                onChange={(e) => setFormData({ ...formData, propertyType: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
              >
                <option value="VILLA">VILLA</option>
                <option value="APARTMENT">APARTMENT</option>
                <option value="PENTHOUSE">PENTHOUSE</option>
                <option value="COMMERCIAL">COMMERCIAL</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Status *
              </label>
              <select
                value={formData.status}
                onChange={(e) => setFormData({ ...formData, status: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700 cursor-pointer"
              >
                <option value="AVAILABLE">AVAILABLE</option>
                <option value="PENDING">PENDING</option>
                <option value="SOLD">SOLD</option>
              </select>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bedrooms
              </label>
              <input
                type="number"
                min="0"
                max="25"
                value={formData.bedrooms}
                onChange={(e) => setFormData({ ...formData, bedrooms: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Bathrooms
              </label>
              <input
                type="number"
                min="0"
                max="25"
                value={formData.bathrooms}
                onChange={(e) => setFormData({ ...formData, bathrooms: e.target.value })}
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700"
              />
            </div>
            <div>
              <label className="block text-xs font-semibold text-slate-700 mb-1">
                Agent Username *
              </label>
              <input
                type="text"
                required
                value={formData.agentUsername}
                onChange={(e) => setFormData({ ...formData, agentUsername: e.target.value })}
                placeholder="e.g. sarah_agent"
                className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              Description & Highlights
            </label>
            <textarea
              rows="3"
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              placeholder="Provide architectural highlights, materials, views, and unique amenities..."
              className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:bg-white focus:outline-hidden focus:border-emerald-700"
            ></textarea>
          </div>

          {/* Modal Footer */}
          <div className="pt-4 border-t border-stone-100 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2.5 rounded-xl text-sm font-semibold text-stone-600 hover:bg-stone-100 transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-5 py-2.5 rounded-xl text-sm font-semibold text-white bg-slate-900 hover:bg-emerald-950 transition-colors shadow-xs flex items-center gap-2"
            >
              {loading ? (
                <span>Saving...</span>
              ) : (
                <span>{propertyToEdit ? 'Save Changes' : 'Create Listing'}</span>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default PropertyFormModal;
