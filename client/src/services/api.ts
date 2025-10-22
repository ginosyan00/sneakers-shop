import axios from 'axios';

// API Base URL
// В режиме разработки используем proxy из package.json
const API_BASE_URL = process.env.REACT_APP_API_URL || '/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    // Проверяем, это admin или user запрос
    const isAdminRoute = config.url?.includes('/admin');
    const token = isAdminRoute 
      ? localStorage.getItem('adminToken')
      : localStorage.getItem('userToken');
    
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      const isAdminRoute = error.config?.url?.includes('/admin');
      if (isAdminRoute) {
        localStorage.removeItem('adminToken');
        window.location.href = '/admin';
      } else {
        localStorage.removeItem('userToken');
        localStorage.removeItem('user');
        // Не делаем редирект для пользователей - пусть просто показывается ошибка
      }
    }
    return Promise.reject(error);
  }
);

// Product API
export const productAPI = {
  // Get all products with filters
  getProducts: (params?: {
    page?: number;
    limit?: number;
    category?: string;
    brand?: string;
    minPrice?: number;
    maxPrice?: number;
    search?: string;
    sortBy?: string;
    sortOrder?: string;
  }) => api.get('/products', { params }),

  // Get single product
  getProduct: (id: string) => api.get(`/products/${id}`),

  // Get featured products
  getFeaturedProducts: () => api.get('/products/featured'),

  // Get categories
  getCategories: () => api.get('/products/categories'),

  // Create product (admin only)
  createProduct: (formData: FormData) => api.post('/products', formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  // Update product (admin only)
  updateProduct: (id: string, formData: FormData) => api.put(`/products/${id}`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' }
  }),

  // Delete product (admin only)
  deleteProduct: (id: string) => api.delete(`/products/${id}`),
};

// Order API
export const orderAPI = {
  // Create order
  createOrder: (orderData: {
    customer: {
      name: string;
      phone: string;
      address: string;
      email: string;
    };
    items: Array<{
      productId: string;
      quantity: number;
      size: string;
      color: string;
    }>;
    paymentMethod: string;
    notes?: string;
  }) => api.post('/orders', orderData),

  // Get all orders (admin only)
  getOrders: (params?: {
    page?: number;
    limit?: number;
    status?: string;
    sortBy?: string;
    sortOrder?: string;
  }) => api.get('/orders', { params }),

  // Get single order (admin only)
  getOrder: (id: string) => api.get(`/orders/${id}`),

  // Update order status (admin only)
  updateOrderStatus: (id: string, status: string) => api.put(`/orders/${id}/status`, { status }),

  // Get order statistics (admin only)
  getOrderStats: () => api.get('/orders/stats'),
};

// User API
export const userAPI = {
  // Register
  register: (data: {
    name: string;
    email: string;
    password: string;
    phone?: string;
    address?: string;
  }) => api.post('/users/register', data),

  // Login
  login: (credentials: { email: string; password: string }) =>
    api.post('/users/login', credentials),

  // Get profile
  getProfile: () => api.get('/users/profile'),

  // Update profile
  updateProfile: (data: {
    name?: string;
    phone?: string;
    address?: string;
  }) => api.put('/users/profile', data),

  // Get user's orders
  getMyOrders: () => api.get('/orders/my-orders'),
};

// Admin API
export const adminAPI = {
  // Login
  login: (credentials: { username: string; password: string }) =>
    api.post('/admin/login', credentials),

  // Get profile
  getProfile: () => api.get('/admin/profile'),

  // Update profile
  updateProfile: (data: {
    username?: string;
    email?: string;
    currentPassword?: string;
    newPassword?: string;
  }) => api.put('/admin/profile', data),

  // Create admin (super admin only)
  createAdmin: (data: {
    username: string;
    email: string;
    password: string;
    role?: string;
  }) => api.post('/admin/create', data),

  // Get all admins (super admin only)
  getAllAdmins: () => api.get('/admin/all'),

  // Deactivate admin (super admin only)
  deactivateAdmin: (id: string) => api.put(`/admin/${id}/deactivate`),
};

// Utility functions
export const formatPrice = (price: number): string => {
  return `$${price.toFixed(2)}`;
};

export const formatDate = (date: string | Date): string => {
  return new Date(date).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};

export default api;
