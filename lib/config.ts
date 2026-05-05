// API Configuration
// Backend API base URL - configured based on environment
// Modes (set via NEXT_PUBLIC_APP_ENV):
//   localhost    → https://admin-staging.einova-vc.com  (default / development)
//   staging      → https://admin-staging.einova-vc.com  (NEXT_PUBLIC_APP_ENV=staging)
//   production   → https://admin.einova-vc.com          (NEXT_PUBLIC_APP_ENV=production)
//
// You can also override entirely with NEXT_PUBLIC_API_BASE_URL.
export const BACKEND_API_BASE_URL =
  process.env.NEXT_PUBLIC_API_BASE_URL ||
  (process.env.NEXT_PUBLIC_APP_ENV === 'production'
    ? 'https://admin.einova-vc.com'
    : 'https://admin-staging.einova-vc.com');

// API Endpoints (all using direct backend API calls)
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    LOGOUT: '/api/v1/auth/logout',
  },
  PROFILE: {
    GET: '/v1/api/profile',
    UPDATE: '/v1/api/profile/update',
    UPDATE_PASSWORD: '/v1/api/profile/update-password',
  },
  LEAD_CAMPAIGN: {
    LIST: '/v1/api/lead-campaign',
    CREATE: '/v1/api/lead-campaign/create',
    GET: (id: number) => `/v1/api/lead-campaign/${id}`,
    UPDATE: (id: number) => `/v1/api/lead-campaign/${id}`,
    DELETE: (id: number) => `/v1/api/lead-campaign/${id}`,
  },
  LEAD: {
    LIST: '/v1/api/lead',
    BY_EMPLOYEE: '/v1/api/lead/by-employee',
    UPLOAD: '/v1/api/lead/upload',
    CREATE: '/v1/api/lead/create',
    GET: (id: number) => `/v1/api/lead/${id}`,
    UPDATE: (id: number) => `/v1/api/lead/${id}`,
    DELETE: (id: number) => `/v1/api/lead/${id}`,
  },
  EMPLOYEE: {
    LIST: '/v1/api/admin/all-employees',
    CREATE: '/v1/api/admin/new-employees',
    ASSIGN: '/v1/api/admin/assign-employees',
  },
  LEAD_CONVERSATION: {
    LIST: '/v1/api/lead-conversation',
    CREATE: '/v1/api/lead-conversation/create',
    GET: (id: number) => `/v1/api/lead-conversation/${id}`,
    UPDATE: (id: number) => `/v1/api/lead-conversation/${id}`,
    DELETE: (id: number) => `/v1/api/lead-conversation/${id}`,
  },
} as const;
