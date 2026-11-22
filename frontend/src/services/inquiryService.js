import apiClient from './apiClient';
import { DEMO_INQUIRIES } from './demoData';

let localInquiries = [...DEMO_INQUIRIES];

export const inquiryService = {
  /**
   * Submit a new inquiry.
   * Endpoint: POST /api/inquiries
   */
  async createInquiry(inquiryData) {
    try {
      const payload = {
        propertyId: Number(inquiryData.propertyId),
        buyerUsername: inquiryData.buyerUsername,
        inquiryType: inquiryData.inquiryType,
        message: inquiryData.message,
        requestVisit: Boolean(inquiryData.requestVisit),
        visitDate: inquiryData.visitDate || null,
        timeSlot: inquiryData.timeSlot || null,
        visitNotes: inquiryData.visitNotes || null,
      };

      const response = await apiClient.post('/api/inquiries', payload);
      return response.data;
    } catch (err) {
      if (!err.response) {
        console.warn('Inquiry service offline; saving to local demo inquiries.');
        const newInquiry = {
          id: Date.now(),
          propertyId: Number(inquiryData.propertyId),
          propertyTitle: inquiryData.propertyTitle || `Property #${inquiryData.propertyId}`,
          buyerUsername: inquiryData.buyerUsername,
          inquiryType: inquiryData.inquiryType,
          message: inquiryData.message,
          status: 'NEW',
          visitId: inquiryData.requestVisit ? Date.now() + 1 : null,
          visitDetails: null,
          createdAt: new Date().toISOString(),
        };
        localInquiries.unshift(newInquiry);
        return newInquiry;
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Failed to submit inquiry.';
      throw new Error(message);
    }
  },

  /**
   * Get inquiries list.
   * Endpoint: GET /api/inquiries?buyerUsername=...&propertyId=...
   */
  async getInquiries(filters = {}) {
    try {
      const params = {};
      if (filters.buyerUsername) params.buyerUsername = filters.buyerUsername;
      if (filters.propertyId) params.propertyId = filters.propertyId;

      const response = await apiClient.get('/api/inquiries', { params });
      return response.data;
    } catch (err) {
      console.warn('Inquiry service offline; using fallback demo inquiries:', err.message);
      let results = [...localInquiries];
      if (filters.buyerUsername) {
        results = results.filter((inq) => inq.buyerUsername.toLowerCase() === filters.buyerUsername.toLowerCase());
      }
      if (filters.propertyId) {
        results = results.filter((inq) => Number(inq.propertyId) === Number(filters.propertyId));
      }
      return results;
    }
  },

  /**
   * Get inquiry by ID.
   * Endpoint: GET /api/inquiries/{id}
   */
  async getInquiryById(id) {
    try {
      const response = await apiClient.get(`/api/inquiries/${id}`);
      return response.data;
    } catch {
      const found = localInquiries.find((inq) => String(inq.id) === String(id));
      if (found) return found;
      throw new Error('Inquiry not found');
    }
  },

  /**
   * Update inquiry status.
   * Endpoint: PATCH /api/inquiries/{id}/status
   */
  async updateStatus(id, status) {
    try {
      const response = await apiClient.patch(`/api/inquiries/${id}/status`, { status });
      return response.data;
    } catch (err) {
      if (!err.response) {
        const found = localInquiries.find((inq) => String(inq.id) === String(id));
        if (found) {
          found.status = status;
          return found;
        }
      }
      const message = err.response?.data?.message || err.response?.data?.error || 'Failed to update inquiry status.';
      throw new Error(message);
    }
  },
};

export default inquiryService;
