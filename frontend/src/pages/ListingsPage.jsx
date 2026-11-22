import { useState, useEffect, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import PropertyCard from '../components/PropertyCard';
import PropertyFilters from '../components/PropertyFilters';
import LoadingSkeleton from '../components/LoadingSkeleton';
import EmptyState from '../components/EmptyState';
import ToastBanner from '../components/ToastBanner';
import propertyService from '../services/propertyService';

export function ListingsPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // Extract filter state from query parameters or default
  const [filters, setFilters] = useState(() => ({
    query: searchParams.get('query') || '',
    city: searchParams.get('city') || 'All',
    propertyType: searchParams.get('propertyType') || 'All',
    status: searchParams.get('status') || 'All',
    maxPrice: searchParams.get('maxPrice') || 'All',
    bedrooms: searchParams.get('bedrooms') || 'All',
    sortBy: searchParams.get('sortBy') || 'newest',
  }));

  // Sync state to URL search parameters
  useEffect(() => {
    const params = new URLSearchParams();
    if (filters.query) params.set('query', filters.query);
    if (filters.city !== 'All') params.set('city', filters.city);
    if (filters.propertyType !== 'All') params.set('propertyType', filters.propertyType);
    if (filters.status !== 'All') params.set('status', filters.status);
    if (filters.maxPrice !== 'All') params.set('maxPrice', filters.maxPrice);
    if (filters.bedrooms !== 'All') params.set('bedrooms', filters.bedrooms);
    if (filters.sortBy !== 'newest') params.set('sortBy', filters.sortBy);
    setSearchParams(params, { replace: true });
  }, [filters, setSearchParams]);

  // Load properties based on backend criteria
  useEffect(() => {
    let isCurrent = true;

    async function loadProperties() {
      setLoading(true);
      setError('');
      try {
        const queryArgs = {
          city: filters.city,
          status: filters.status,
          maxPrice: filters.maxPrice !== 'All' ? filters.maxPrice : undefined,
          propertyType: filters.propertyType,
          bedrooms: filters.bedrooms,
          query: filters.query,
        };
        const data = await propertyService.getAllProperties(queryArgs);
        if (isCurrent) {
          setProperties(data);
        }
      } catch (err) {
        if (isCurrent) {
          setError(err.message || 'Failed to load property listings.');
        }
      } finally {
        if (isCurrent) {
          setLoading(false);
        }
      }
    }

    loadProperties();

    return () => {
      isCurrent = false;
    };
  }, [filters.city, filters.status, filters.maxPrice, filters.propertyType, filters.bedrooms, filters.query]);

  // Client-side sorting and secondary filtering
  const displayedProperties = useMemo(() => {
    let result = [...properties];

    if (filters.sortBy === 'price_asc') {
      result.sort((a, b) => Number(a.price) - Number(b.price));
    } else if (filters.sortBy === 'price_desc') {
      result.sort((a, b) => Number(b.price) - Number(a.price));
    } else {
      // Default: newest first
      result.sort((a, b) => new Date(b.createdAt || 0) - new Date(a.createdAt || 0));
    }

    return result;
  }, [properties, filters.sortBy]);

  const handleResetFilters = () => {
    setFilters({
      query: '',
      city: 'All',
      propertyType: 'All',
      status: 'All',
      maxPrice: 'All',
      bedrooms: 'All',
      sortBy: 'newest',
    });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      {/* Page Header */}
      <div className="border-b border-stone-200 pb-5">
        <div className="text-xs font-mono font-semibold uppercase tracking-widest text-emerald-800 mb-1">
          Property Inventory
        </div>
        <h1 className="text-3xl font-serif font-bold text-slate-900 tracking-tight">
          Curated Architectural Residences
        </h1>
        <p className="mt-1 text-sm text-stone-600">
          Filter and inspect available luxury villas, sky penthouses, and commercial spaces.
        </p>
      </div>

      {error && <ToastBanner type="error" message={error} onClose={() => setError('')} />}

      {/* Filter Component */}
      <PropertyFilters
        filters={filters}
        onFilterChange={setFilters}
        onReset={handleResetFilters}
        totalCount={displayedProperties.length}
      />

      {/* Main Content Area */}
      {loading ? (
        <LoadingSkeleton count={6} />
      ) : displayedProperties.length === 0 ? (
        <EmptyState
          title="No properties match your selection"
          description="Try broadening your search criteria, adjusting maximum budget, or resetting your filters."
          actionLabel="Reset All Filters"
          onAction={handleResetFilters}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {displayedProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>
      )}
    </div>
  );
}

export default ListingsPage;
