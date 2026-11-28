import apiClient from './apiClient';

export const inquiryService = {
  /**
   * Submit a new inquiry.
   * Endpoint: POST /api/inquiries
   */
  async createInquiry(inquiryData) {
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
  },

  /**
   * Get inquiries list.
   * Endpoint: GET /api/inquiries?buyerUsername=...&propertyId=...
   */
  async getInquiries(filters = {}) {
    const params = {};
    if (filters.buyerUsername) params.buyerUsername = filters.buyerUsername;
    if (filters.propertyId) params.propertyId = filters.propertyId;

    const response = await apiClient.get('/api/inquiries', { params });
    const data = response.data;
    if (Array.isArray(data)) return data;
    if (Array.isArray(data?.content)) return data.content;
    if (Array.isArray(data?.data)) return data.data;
    if (Array.isArray(data?.inquiries)) return data.inquiries;
    return [];
  },

  /**
   * Get inquiry by ID.
   * Endpoint: GET /api/inquiries/{id}
   */
  async getInquiryById(id) {
    const response = await apiClient.get(`/api/inquiries/${id}`);
    return response.data;
  },

  /**
   * Update inquiry status.
   * Endpoint: PATCH /api/inquiries/{id}/status
   */
  async updateStatus(id, status) {
    const response = await apiClient.patch(`/api/inquiries/${id}/status`, { status });
    return response.data;
  },
};

export default inquiryService;
