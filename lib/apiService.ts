import axios from 'axios';
import { API_ENDPOINTS, BACKEND_API_BASE_URL } from './config';
import { LoginResponse } from './auth';
import { getAuthToken } from './auth';

// Create axios instance for all backend API calls
const backendApi = axios.create({
  baseURL: BACKEND_API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: true, // Enable CORS credentials
  timeout: 30000, // 30 seconds timeout
});

// Add token to all backend API requests
backendApi.interceptors.request.use((config) => {
  const token = getAuthToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors globally
backendApi.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== 'undefined') {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    return Promise.reject(error);
  }
);

// ─── Auth APIs ────────────────────────────────────────────────────────────
export const loginUser = async (email: string, password: string): Promise<LoginResponse> => {
  const response = await backendApi.post(API_ENDPOINTS.AUTH.LOGIN, { email, password });
  return response.data;
};

export const logoutUser = async (): Promise<void> => {
  await backendApi.post(API_ENDPOINTS.AUTH.LOGOUT);
};

// ─── Profile APIs ─────────────────────────────────────────────────────────
export const getProfile = async () => {
  const response = await backendApi.get(API_ENDPOINTS.PROFILE.GET);
  return response.data;
};

export const updateProfile = async (data: { name: string; phone: string }) => {
  const response = await backendApi.put(API_ENDPOINTS.PROFILE.UPDATE, data);
  return response.data;
};

export const updatePassword = async (data: {
  password: string;
  confirmPassword: string;
  code: string;
}) => {
  const response = await backendApi.put(API_ENDPOINTS.PROFILE.UPDATE_PASSWORD, data);
  return response.data;
};



