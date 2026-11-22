import apiClient from './apiClient';
import { DEMO_PROPERTIES, getPropertyImage } from './demoData';

// In-memory property cache to support local additions and updates in demo fallback mode
let localProperties = [...DEMO_PROPERTIES];

export const propertyService = {
  /**
   * Get all properties with optional filters.
   * Endpoint: GET /api/properties?city=...&status=...&maxPrice=...
   */
  async getAllProperties(filters = {}) {
    try {
      const params = {};
      if (filters.city && filters.city !== 'All') params.city = filters.city;
      if (filters.status && filters.status !== 'All') params.status = filters.status;
      if (filters.maxPrice && Number(filters.maxPrice) > 0) params.maxPrice = filters.maxPrice;

      const response = await apiClient.get('/api/properties', { params });
      const data = response.data;

      // Enhance with images
      return data.map((prop) => ({
        ...prop,
        image: getPropertyImage(prop.id),
      }));
    } catch (err) {
      console.warn('Failed to fetch from backend; falling back to demo properties:', err.message);
      let results = [...localProperties];

      if (filters.city && filters.city !== 'All') {
        results = results.filter((p) => p.city.toLowerCase() === filters.city.toLowerCase());
      }
      if (filters.status && filters.status !== 'All') {
        results = results.filter((p) => p.status === filters.status);
      }
      if (filters.propertyType && filters.propertyType !== 'All') {
        results = results.filter((p) => p.propertyType === filters.propertyType);
      }
      if (filters.maxPrice && Number(filters.maxPrice) > 0) {
        results = results.filter((p) => Number(p.price) <= Number(filters.maxPrice));
      }
      if (filters.minPrice && Number(filters.minPrice) > 0) {
        results = results.filter((p) => Number(p.price) >= Number(filters.minPrice));
      }
      if (filters.bedrooms && filters.bedrooms !== 'All') {
        results = results.filter((p) => p.bedrooms >= Number(filters.bedrooms));
      }
      if (filters.query) {
        const q = filters.query.toLowerCase();
        results = results.filter(
          (p) =>
            p.title.toLowerCase().includes(q) ||
            p.city.toLowerCase().includes(q) ||
            p.address.toLowerCase().includes(q) ||
            p.propertyType.toLowerCase().includes(q)
        );
      }
      return results;
    }
  },

  /**
   * Get property by ID.
   * Endpoint: GET /api/properties/{id}
   */
  async getPropertyById(id) {
    try {
      const response = await apiClient.get(`/api/properties/${id}`);
      return {
        ...response.data,
        image: getPropertyImage(response.data.id),
      };
    } catch (err) {
      console.warn(`Failed to fetch property #${id} from backend; falling back to demo data:`, err.message);
      const found = localProperties.find((p) => String(p.id) === String(id));
      if (found) return found;
      // If not found in demo, synthesize safe fallback
      return {
        id: Number(id),
        title: `Architectural Estate #${id}`,
        description: 'Spectacular contemporary residence featuring world-class craftsmanship and scenic vistas.',
        address: '500 Scenic Crest Drive',
        city: 'Beverly Hills',
        price: 2850000.0,
        propertyType: 'VILLA',
        status: 'AVAILABLE',
        bedrooms: 4,
        bathrooms: 4,
        agentUsername: 'sarah_agent',
        createdAt: new Date().toISOString(),
        image: getPropertyImage(id),
      };
    }
  },

  /**
   * Create a new property listing.
   * Endpoint: POST /api/properties
   */
  async createProperty(propertyData) {
    try {
      const response = await apiClient.post('/api/properties', propertyData);
      return response.data;
    } catch (err) {
      if (!err.response) {
        console.warn('Backend offline; saving property to local demo state.');
        const newProperty = {
          id: Date.now(),
          ...propertyData,
          createdAt: new Date().toISOString(),
          image: getPropertyImage(localProperties.length + 1),
        };
        localProperties.unshift(newProperty);
        return newProperty;
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Failed to create property.';
      throw new Error(message);
    }
  },

  /**
   * Update existing property.
   * Endpoint: PUT /api/properties/{id}
   */
  async updateProperty(id, propertyData) {
    try {
      const response = await apiClient.put(`/api/properties/${id}`, propertyData);
      return response.data;
    } catch (err) {
      if (!err.response) {
        console.warn('Backend offline; updating property in local demo state.');
        const idx = localProperties.findIndex((p) => String(p.id) === String(id));
        if (idx !== -1) {
          localProperties[idx] = { ...localProperties[idx], ...propertyData };
          return localProperties[idx];
        }
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Failed to update property.';
      throw new Error(message);
    }
  },

  /**
   * Delete property listing.
   * Endpoint: DELETE /api/properties/{id}
   */
  async deleteProperty(id) {
    try {
      const response = await apiClient.delete(`/api/properties/${id}`);
      return response.data;
    } catch (err) {
      if (!err.response) {
        localProperties = localProperties.filter((p) => String(p.id) !== String(id));
        return { message: 'Property deleted successfully (demo mode)' };
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Failed to delete property.';
      throw new Error(message);
    }
  },

  /**
   * Check availability.
   * Endpoint: GET /api/properties/{id}/availability
   */
  async checkAvailability(id) {
    try {
      const response = await apiClient.get(`/api/properties/${id}/availability`);
      return response.data;
    } catch {
      return {
        id: Number(id),
        available: true,
        status: 'AVAILABLE',
        message: 'Property is available for scheduling (demo mode)',
      };
    }
  },
};

export default propertyService;
