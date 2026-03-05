import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add auth token to requests
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
  }
  return config;
});

// Handle auth errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// Auth
export const authApi = {
  register: (data: any) => api.post('/auth/register', data),
  login: (data: any) => api.post('/auth/login', data),
  getMe: () => api.get('/auth/me'),
  updateProfile: (data: any) => api.put('/auth/profile', data),
  changePassword: (data: any) => api.put('/auth/password', data),
};

// Campaigns
export const campaignsApi = {
  getAll: (params?: any) => api.get('/campaigns', { params }),
  getFeatured: () => api.get('/campaigns/featured'),
  getBySlug: (slug: string) => api.get(`/campaigns/${slug}`),
  create: (data: any) => api.post('/campaigns', data),
  update: (id: string, data: any) => api.put(`/campaigns/${id}`, data),
  delete: (id: string) => api.delete(`/campaigns/${id}`),
  uploadImage: (id: string, formData: any) => 
    api.post(`/campaigns/${id}/images`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    }),
};

// Donations
export const donationsApi = {
  getByCampaign: (campaignId: string, params?: any) => 
    api.get(`/donations/campaign/${campaignId}`, { params }),
  getMy: () => api.get('/donations/my'),
  getById: (id: string) => api.get(`/donations/${id}`),
  create: (data: any) => api.post('/donations', data),
  updateStatus: (id: string, data: any) => api.put(`/donations/${id}/status`, data),
  getAll: (params?: any) => api.get('/donations/admin/all', { params }),
  export: () => api.get('/donations/admin/export', { responseType: 'blob' }),
};

// Payments
export const paymentsApi = {
  createStripeIntent: (data: any) => api.post('/payments/stripe/create-payment-intent', data),
  getStripeConfig: () => api.get('/payments/stripe/config'),
  createStripeCheckoutSession: (data: any) => api.post('/payments/stripe/create-checkout-session', data),
  verifyStripeSession: (sessionId: string) => api.get('/payments/stripe/verify-session', { params: { sessionId } }),
  createPayPalOrder: (data: any) => api.post('/payments/paypal/create-order', data),
  capturePayPalOrder: (data: any) => api.post('/payments/paypal/capture-order', data),
  getCryptoPaymentDetails: (params: any) => api.get('/payments/crypto/payment-details', { params }),
  getCashAppLink: () => api.get('/payments/cashapp/link'),
  getWalletBalances: () => api.get('/payments/crypto/balances'),
};

// Public
export const publicApi = {
  getTestimonials: (params?: any) => api.get('/public/testimonials', { params }),
  getFeaturedTestimonials: () => api.get('/public/testimonials/featured'),
  getBoardMembers: () => api.get('/public/board'),
  getReports: (params?: any) => api.get('/public/reports', { params }),
  getWallets: () => api.get('/public/wallets'),
  getImpactStats: () => api.get('/public/impact-stats'),
  getSettings: () => api.get('/public/settings'),
  getTransparencyData: () => api.get('/public/transparency'),
  getCategories: () => api.get('/public/categories'),
};

// Admin
export const adminApi = {
  login: (data: any) => api.post('/admin/login', data),
  getProfile: () => api.get('/admin/profile'),
  getDashboard: (params?: any) => api.get('/admin/dashboard', { params }),
  getAllAdmins: () => api.get('/admin/all'),
  createAdmin: (data: any) => api.post('/admin', data),
  updateAdmin: (id: string, data: any) => api.put(`/admin/${id}`, data),
  getSettings: () => api.get('/admin/settings'),
  updateSettings: (data: any) => api.put('/admin/settings', data),
  getImpactStats: () => api.get('/admin/impact-stats'),
  updateImpactStats: (data: any) => api.put('/admin/impact-stats', data),
  uploadReport: (formData: any) => api.post('/admin/reports', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

// Testimonials
export const testimonialsApi = {
  getAll: (params?: any) => api.get('/testimonials', { params }),
  getFeatured: () => api.get('/testimonials/featured'),
  create: (data: any) => api.post('/testimonials', data),
  approve: (id: string) => api.put(`/testimonials/${id}/approve`),
  feature: (id: string, isFeatured: boolean) => api.put(`/testimonials/${id}/feature`, { isFeatured }),
  delete: (id: string) => api.delete(`/testimonials/${id}`),
};

// Board
export const boardApi = {
  getAll: () => api.get('/board'),
  getAllAdmin: () => api.get('/board/admin/all'),
  getById: (id: string) => api.get(`/board/${id}`),
  create: (formData: any) => api.post('/board', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id: string, formData: any) => api.put(`/board/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  delete: (id: string) => api.delete(`/board/${id}`),
  reorder: (boardMembers: any[]) => api.put('/board/reorder', { boardMembers }),
};

// Reports
export const reportsApi = {
  getAll: (params?: any) => api.get('/reports', { params }),
  getById: (id: string) => api.get(`/reports/${id}`),
  create: (formData: any) => api.post('/reports', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  update: (id: string, data: any) => api.put(`/reports/${id}`, data),
  delete: (id: string) => api.delete(`/reports/${id}`),
};

// Transactions
export const transactionsApi = {
  getMy: () => api.get('/transactions/my'),
  getAll: (params?: any) => api.get('/transactions/admin/all', { params }),
  getById: (id: string) => api.get(`/transactions/${id}`),
};

export default api;
