// ─── Backend Base URL ─────────────────────────────────────────────────────────
//  Resolved at runtime using window.location.hostname — no env variables needed.
//
//  localhost                             → https://admin-staging.einova-vc.com  (dev)
//  admin-panel-staging.einova-vc.com     → https://admin-staging.einova-vc.com  (staging)
//  admin-panel.einova-vc.com             → https://admin.einova-vc.com          (production)
// ──────────────────────────────────────────────────────────────────────────────

let BACKEND_API_BASE_URL = 'https://admin-staging.einova-vc.com'; // safe default

if (typeof window !== 'undefined') {
  const hostname = window.location.hostname;

  if (hostname === 'localhost') {
    BACKEND_API_BASE_URL = 'https://admin-staging.einova-vc.com';         // local dev
  } else if (hostname === 'admin-panel-staging.einova-vc.com') {
    BACKEND_API_BASE_URL = 'https://admin-staging.einova-vc.com';         // staging
  } else if (hostname === 'admin-panel.einova-vc.com') {
    BACKEND_API_BASE_URL = 'https://admin.einova-vc.com';                 // production
  }
}

export { BACKEND_API_BASE_URL };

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
} as const;
