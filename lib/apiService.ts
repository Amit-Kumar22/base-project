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
    // Log error details for debugging
    console.error('API Error:', {
      message: error.message,
      code: error.code,
      url: error.config?.url,
      status: error.response?.status,
    });

    if (error.response?.status === 401) {
      // Unauthorized - clear token and redirect to login
      if (typeof window !== 'undefined') {
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        window.location.href = '/login';
      }
    }
    
    // Handle timeout errors
    if (error.code === 'ECONNABORTED' || error.code === 'ERR_NETWORK') {
      console.error('Network error or timeout - please check backend availability');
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

// ─── Lead Campaign Types ──────────────────────────────────────────────────
export interface LeadCampaign {
  id: number;
  created: string;
  updated: string;
  campaignId: string;
  campaignName: string;
  adsetId: string;
  adsetName: string;
  adId: string;
  adName: string;
  formId: string;
  formName: string;
  active: boolean;
}

export interface LeadCampaignListResponse {
  statusCode: string;
  message: string;
  result: {
    content: LeadCampaign[];
    totalElements: number;
    totalPages: number;
    pageNumber: number;
    pageSize: number;
    last: boolean;
  };
}

export interface LeadCampaignParams {
  page?: number;
  size?: number;
  sort?: string[];
  search?: string;
}

// ─── Lead Campaign APIs ───────────────────────────────────────────────────
export const getLeadCampaigns = async (params: LeadCampaignParams = {}) => {
  const queryParams = new URLSearchParams();
  if (params.page !== undefined) queryParams.append('page', params.page.toString());
  if (params.size !== undefined) queryParams.append('size', params.size.toString());
  if (params.sort) params.sort.forEach(s => queryParams.append('sort', s));
  if (params.search) queryParams.append('search', params.search);
  
  const response = await backendApi.get<LeadCampaignListResponse>(
    `${API_ENDPOINTS.LEAD_CAMPAIGN.LIST}?${queryParams.toString()}`
  );
  return response.data;
};

export const getLeadCampaignById = async (id: number) => {
  const response = await backendApi.get<LeadCampaign>(API_ENDPOINTS.LEAD_CAMPAIGN.GET(id));
  return response.data;
};

export const createLeadCampaign = async (data: Omit<LeadCampaign, 'id'>) => {
  const response = await backendApi.post(API_ENDPOINTS.LEAD_CAMPAIGN.CREATE, data);
  return response.data;
};

export const updateLeadCampaign = async (id: number, data: LeadCampaign) => {
  const response = await backendApi.put(API_ENDPOINTS.LEAD_CAMPAIGN.UPDATE(id), data);
  return response.data;
};

export const deleteLeadCampaign = async (id: number) => {
  const response = await backendApi.delete(API_ENDPOINTS.LEAD_CAMPAIGN.DELETE(id));
  return response.data;
};

// ─── Lead Types ───────────────────────────────────────────────────────────
export type LeadPlatform = 'fb' | 'google' | 'instagram' | 'linkedin' | 'other';
export type LeadStatus = 'new_lead' | 'contacted' | 'qualified' | 'converted' | 'lost';
export type ConversationStatus = 'CONTACTED' | 'NOT_CONTACTED' | 'INTERESTED' | 'NOT_INTERESTED' | 'CONVERTED' | 'FOLLOW_UP' | 'CLOSED' | 'NO_RESPONSE';

export interface LeadUser {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  role: string;
}

export interface LeadConversation {
  user: LeadUser;
  message: string;
  followUpDate: string;
  conversationStatus: ConversationStatus;
}

export interface Lead {
  id: number;
  created: string;
  name: string;
  email: string;
  source: string;
  form: string;
  chennel: string;
  stage: string;
  owner: string;
  labels: string;
  phone: string;
  secondaryPhonNumber: string;
  whatsappNumber: string;
  status: string;
  // Legacy fields (kept for create/edit compatibility)
  updated?: string;
  sourceLeadId?: string;
  platform?: LeadPlatform;
  isOrganic?: boolean;
  campaign?: LeadCampaign | null;
  fullName?: string;
  phoneNumber?: string;
  phoneRaw?: string;
  uploadBatchId?: number;
  finalStatus?: string;
  assignedTo?: string;
  user?: LeadUser | null;
  notes?: string;
  conversations?: LeadConversation[];
  active?: boolean;
}

export interface LeadDetailResponse {
  statusCode: string;
  message: string;
  result: Lead;
}

export interface LeadListResponse {
  statusCode: string;
  message: string;
  result: {
    content: Lead[];
    totalElements: number;
    totalPages: number;
    pageNumber: number;
    pageSize: number;
    last: boolean;
  };
}

export interface LeadParams {
  page?: number;
  size?: number;
  sort?: string[];
}

// ─── Lead APIs ────────────────────────────────────────────────────────────
export const getLeads = async (params: LeadParams = {}) => {
  const queryParams = new URLSearchParams();
  if (params.page !== undefined) queryParams.append('page', params.page.toString());
  if (params.size !== undefined) queryParams.append('size', params.size.toString());
  if (params.sort) params.sort.forEach(s => queryParams.append('sort', s));
  
  const response = await backendApi.get<LeadListResponse>(
    `${API_ENDPOINTS.LEAD.LIST}?${queryParams.toString()}`
  );
  return response.data;
};

export const getLeadsByEmployee = async (params: LeadParams = {}) => {
  const queryParams = new URLSearchParams();
  if (params.page !== undefined) queryParams.append('page', params.page.toString());
  if (params.size !== undefined) queryParams.append('size', params.size.toString());
  if (params.sort) params.sort.forEach(s => queryParams.append('sort', s));
  const response = await backendApi.get<LeadListResponse>(
    `${API_ENDPOINTS.LEAD.BY_EMPLOYEE}?${queryParams.toString()}`
  );
  return response.data;
};

export const getLeadById = async (id: number) => {
  const response = await backendApi.get<LeadDetailResponse>(API_ENDPOINTS.LEAD.GET(id));
  return response.data;
};

// Upload leads file (binary) - expects multipart/form-data with file under key 'file'
export const uploadLeadFile = async (file: File) => {
  const formData = new FormData();
  formData.append('file', file);

  // Use a separate axios call to let browser set the correct Content-Type including boundary
  const response = await backendApi.post(API_ENDPOINTS.LEAD.UPLOAD, formData, {
    headers: {
      // Let the browser set Content-Type for multipart/form-data
      'Content-Type': 'multipart/form-data',
    },
    timeout: 120000, // larger timeout for file uploads
  });

  return response.data;
};

// ─── Employee Types ───────────────────────────────────────────────────────
export type EmployeeRole = 'SUPERADMIN' | 'ADMIN' | 'MANAGER' | 'EMPLOYEE';

export interface Employee {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  city: string;
  role: EmployeeRole;
}

export interface EmployeeCreateRequest {
  name: string;
  email: string;
  phone: string;
  password: string;
}

export interface EmployeeListResponse {
  content: Employee[];
  totalElements: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
  last: boolean;
}

export interface EmployeeParams {
  page?: number;
  size?: number;
  sort?: string[];
  search?: string;
}

// ─── Employee APIs ────────────────────────────────────────────────────────
export const getEmployees = async (params: EmployeeParams = {}) => {
  const queryParams = new URLSearchParams();
  if (params.page !== undefined) queryParams.append('page', params.page.toString());
  if (params.size !== undefined) queryParams.append('size', params.size.toString());
  if (params.sort) params.sort.forEach(s => queryParams.append('sort', s));
  if (params.search) queryParams.append('search', params.search);

  const response = await backendApi.get<EmployeeListResponse>(
    `${API_ENDPOINTS.EMPLOYEE.LIST}?${queryParams.toString()}`
  );
  return response.data;
};

export const createEmployee = async (data: EmployeeCreateRequest) => {
  const response = await backendApi.post(API_ENDPOINTS.EMPLOYEE.CREATE, data);
  return response.data;
};

export const assignEmployee = async (data: { leadId: number; userId: number }) => {
  const response = await backendApi.put(API_ENDPOINTS.EMPLOYEE.ASSIGN, data);
  return response.data;
};

// ─── Lead Conversation Types ───────────────────────────────────────────────

export interface LeadConversation {
  id: number;
  created: string;
  updated: string;
  lead: Lead;
  message: string;
  followUpDate: string;
  conversationStatus: ConversationStatus;
  active: boolean;
}

export interface LeadConversationCreateRequest {
  leadId: number;
  message: string;
  followUpDate: string;
  conversationStatus: ConversationStatus;
}

export interface LeadConversationListResponse {
  content: LeadConversation[];
  totalElements: number;
  totalPages: number;
  pageNumber: number;
  pageSize: number;
  last: boolean;
}

export interface LeadConversationParams {
  page?: number;
  size?: number;
  sort?: string[];
  search?: string;
}

// ─── Lead Conversation APIs ───────────────────────────────────────────────
export const getLeadConversations = async (params: LeadConversationParams = {}) => {
  const queryParams = new URLSearchParams();
  if (params.page !== undefined) queryParams.append('page', params.page.toString());
  if (params.size !== undefined) queryParams.append('size', params.size.toString());
  if (params.sort) params.sort.forEach(s => queryParams.append('sort', s));
  if (params.search) queryParams.append('search', params.search);
  const response = await backendApi.get<{ result: LeadConversationListResponse }>(
    `${API_ENDPOINTS.LEAD_CONVERSATION.LIST}?${queryParams.toString()}`
  );
  return response.data.result;
};

export const createLeadConversation = async (data: LeadConversationCreateRequest) => {
  const response = await backendApi.post(API_ENDPOINTS.LEAD_CONVERSATION.CREATE, data);
  return response.data;
};

export const getLeadConversation = async (id: number) => {
  const response = await backendApi.get(API_ENDPOINTS.LEAD_CONVERSATION.GET(id));
  return response.data;
};

export const updateLeadConversation = async (id: number, data: Partial<LeadConversationCreateRequest>) => {
  const response = await backendApi.put(API_ENDPOINTS.LEAD_CONVERSATION.UPDATE(id), data);
  return response.data;
};

export const deleteLeadConversation = async (id: number) => {
  const response = await backendApi.delete(API_ENDPOINTS.LEAD_CONVERSATION.DELETE(id));
  return response.data;
};
