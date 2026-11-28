import apiClient from './apiClient';

export const visitService = {
  /**
   * Schedule a new property inspection visit.
   * Endpoint: POST /api/visits
   */
  async scheduleVisit(visitData) {
    const response = await apiClient.post('/api/visits', {
      propertyId: Number(visitData.propertyId),
      buyerUsername: visitData.buyerUsername,
      visitDate: visitData.visitDate,
      timeSlot: visitData.timeSlot,
      notes: visitData.notes || '',
    });
    return response.data;
  },

  /**
   * Get list of scheduled visits.
   * Endpoint: GET /api/visits?buyerUsername=...&propertyId=...
   */
  async getVisits(filters = {}) {
    const params = {};
    if (filters.buyerUsername) params.buyerUsername = filters.buyerUsername;
    if (filters.propertyId) params.propertyId = filters.propertyId;

    const response = await apiClient.get('/api/visits', { params });
    const data = response.data;
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.content)) return data.content;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.visits)) return data.visits;
    return [];
  },

  /**
   * Get visit by ID.
   * Endpoint: GET /api/visits/{id}
   */
  async getVisitById(id) {
    const response = await apiClient.get(`/api/visits/${id}`);
    return response.data;
  },

  /**
   * Cancel visit.
   * Endpoint: POST /api/visits/{id}/cancel
   */
  async cancelVisit(id) {
    const response = await apiClient.post(`/api/visits/${id}/cancel`);
    return response.data;
  },

  /**
   * Update visit status.
   * Endpoint: PATCH /api/visits/{id}/status
   */
  async updateStatus(id, status) {
    const response = await apiClient.patch(`/api/visits/${id}/status`, { status });
    return response.data;
  },
};

export default visitService;
