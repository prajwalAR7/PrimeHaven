import apiClient from './apiClient';
import { DEMO_VISITS } from './demoData';

let localVisits = [...DEMO_VISITS];

export const visitService = {
  /**
   * Schedule a new property inspection visit.
   * Endpoint: POST /api/visits
   */
  async scheduleVisit(visitData) {
    try {
      const response = await apiClient.post('/api/visits', {
        propertyId: Number(visitData.propertyId),
        buyerUsername: visitData.buyerUsername,
        visitDate: visitData.visitDate,
        timeSlot: visitData.timeSlot,
        notes: visitData.notes || '',
      });
      return response.data;
    } catch (err) {
      if (!err.response) {
        console.warn('Backend offline; saving visit to demo cache.');
        const newVisit = {
          id: Date.now(),
          propertyId: Number(visitData.propertyId),
          buyerUsername: visitData.buyerUsername,
          visitDate: visitData.visitDate,
          timeSlot: visitData.timeSlot,
          notes: visitData.notes || '',
          status: 'SCHEDULED',
          createdAt: new Date().toISOString(),
        };
        localVisits.unshift(newVisit);
        return newVisit;
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Failed to schedule property visit.';
      throw new Error(message);
    }
  },

  /**
   * Get list of scheduled visits.
   * Endpoint: GET /api/visits?buyerUsername=...&propertyId=...
   */
  async getVisits(filters = {}) {
    try {
      const params = {};
      if (filters.buyerUsername) params.buyerUsername = filters.buyerUsername;
      if (filters.propertyId) params.propertyId = filters.propertyId;

      const response = await apiClient.get('/api/visits', { params });
      return response.data;
    } catch (err) {
      console.warn('Visit service offline; using fallback demo visits:', err.message);
      let results = [...localVisits];
      if (filters.buyerUsername) {
        results = results.filter((v) => v.buyerUsername.toLowerCase() === filters.buyerUsername.toLowerCase());
      }
      if (filters.propertyId) {
        results = results.filter((v) => Number(v.propertyId) === Number(filters.propertyId));
      }
      return results;
    }
  },

  /**
   * Get visit by ID.
   * Endpoint: GET /api/visits/{id}
   */
  async getVisitById(id) {
    try {
      const response = await apiClient.get(`/api/visits/${id}`);
      return response.data;
    } catch {
      const found = localVisits.find((v) => String(v.id) === String(id));
      if (found) return found;
      throw new Error('Visit not found');
    }
  },

  /**
   * Cancel visit.
   * Endpoint: POST /api/visits/{id}/cancel
   */
  async cancelVisit(id) {
    try {
      const response = await apiClient.post(`/api/visits/${id}/cancel`);
      return response.data;
    } catch (err) {
      if (!err.response) {
        const found = localVisits.find((v) => String(v.id) === String(id));
        if (found) {
          found.status = 'CANCELLED';
          return found;
        }
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Failed to cancel visit.';
      throw new Error(message);
    }
  },

  /**
   * Update visit status.
   * Endpoint: PATCH /api/visits/{id}/status
   */
  async updateStatus(id, status) {
    try {
      const response = await apiClient.patch(`/api/visits/${id}/status`, { status });
      return response.data;
    } catch (err) {
      if (!err.response) {
        const found = localVisits.find((v) => String(v.id) === String(id));
        if (found) {
          found.status = status;
          return found;
        }
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Failed to update visit status.';
      throw new Error(message);
    }
  },
};

export default visitService;
