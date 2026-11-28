import { useState, useEffect, useMemo, useRef } from 'react';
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
  const [totalInventoryCount, setTotalInventoryCount] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const requestIdRef = useRef(0);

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
    const currentRequestId = ++requestIdRef.current;
    let isMounted = true;

    async function loadProperties() {
      setLoading(true);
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
        if (isMounted && currentRequestId === requestIdRef.current) {
          setProperties(data);
          setError(''); // Clear error on successful primary load
          if (
            filters.city === 'All' &&
            filters.status === 'All' &&
            filters.propertyType === 'All' &&
            filters.bedrooms === 'All' &&
            filters.maxPrice === 'All' &&
            !filters.query.trim()
          ) {
            setTotalInventoryCount(data.length);
          }
        }
      } catch (err) {
        if (isMounted && currentRequestId === requestIdRef.current) {
          // If we already have properties in view, suppress intrusive banner or show warning
          setError(err.message || 'Failed to load property listings.');
        }
      } finally {
        if (isMounted && currentRequestId === requestIdRef.current) {
          setLoading(false);
        }
      }
    }

    // Debounce search query changes slightly to avoid rapid cancellations
    const timer = setTimeout(() => {
      loadProperties();
    }, filters.query ? 250 : 0);

    return () => {
      isMounted = false;
      clearTimeout(timer);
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

  const isFiltered = useMemo(() => {
    return (
      (filters.query && filters.query.trim() !== '') ||
      filters.city !== 'All' ||
      filters.propertyType !== 'All' ||
      filters.status !== 'All' ||
      filters.maxPrice !== 'All' ||
      filters.bedrooms !== 'All'
    );
  }, [filters]);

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
        isFiltered || totalInventoryCount > 0 ? (
          <EmptyState
            title="No properties match your selection"
            description="Try broadening your search criteria, adjusting maximum budget, or resetting your filters."
            actionLabel="Reset All Filters"
            onAction={handleResetFilters}
          />
        ) : (
          <EmptyState
            title="No properties listed yet"
            description="The luxury portfolio is currently being curated. Please check back shortly for new architectural listings."
          />
        )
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
