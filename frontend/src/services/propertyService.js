import apiClient from './apiClient';

export const propertyService = {
  /**
   * Get all properties with optional filters.
   * Endpoint: GET /api/properties?city=...&status=...&maxPrice=...
   */
  async getAllProperties(filters = {}) {
    const params = {};
    if (filters.city && filters.city !== 'All') params.city = filters.city;
    if (filters.status && filters.status !== 'All') params.status = filters.status;
    if (filters.maxPrice && Number(filters.maxPrice) > 0) params.maxPrice = filters.maxPrice;

    const response = await apiClient.get('/api/properties', { params });
    const data = response.data;
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.content)) return data.content;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.properties)) return data.properties;
    return [];
  },

  /**
   * Get property by ID.
   * Endpoint: GET /api/properties/{id}
   */
  async getPropertyById(id) {
    const response = await apiClient.get(`/api/properties/${id}`);
    return response.data;
  },

  /**
   * Create a new property listing.
   * Endpoint: POST /api/properties
   */
  async createProperty(propertyData) {
    const response = await apiClient.post('/api/properties', propertyData);
    return response.data;
  },

  /**
   * Update existing property.
   * Endpoint: PUT /api/properties/{id}
   */
  async updateProperty(id, propertyData) {
    const response = await apiClient.put(`/api/properties/${id}`, propertyData);
    return response.data;
  },

  /**
   * Delete property listing.
   * Endpoint: DELETE /api/properties/{id}
   */
  async deleteProperty(id) {
    const response = await apiClient.delete(`/api/properties/${id}`);
    return response.data;
  },

  /**
   * Check availability.
   * Endpoint: GET /api/properties/{id}/availability
   */
  async checkAvailability(id) {
    const response = await apiClient.get(`/api/properties/${id}/availability`);
    return response.data;
  },
};

export default propertyService;
