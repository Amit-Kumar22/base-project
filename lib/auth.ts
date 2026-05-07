// auth.ts

export interface User {
  fullName: string;
  email: string;
  phone: string;
  role: string;
}

export interface LoginResponse {
  accessToken: string;
  data: User;
}

// ─────────────────────────────────────────────────────────────
// Cookie Configuration
// ─────────────────────────────────────────────────────────────

const COOKIE_OPTIONS =
  "; path=/; SameSite=Lax; max-age=86400";

/**
 * Create secure cookie string
 */
function buildCookieString(
  name: string,
  value: string
): string {
  const secure =
    typeof window !== "undefined" &&
    window.location.protocol === "https:"
      ? "; Secure"
      : "";

  return `${name}=${encodeURIComponent(
    value
  )}${COOKIE_OPTIONS}${secure}`;
}

/**
 * Delete cookie
 */
function deleteCookie(name: string): void {
  if (typeof document !== "undefined") {
    document.cookie = `${name}=; path=/; max-age=0; SameSite=Lax`;
  }
}

// ─────────────────────────────────────────────────────────────
// Token Management
// ─────────────────────────────────────────────────────────────

/**
 * Save JWT token in cookie
 * Middleware will read this cookie
 */
export const setAuthToken = (token: string) => {
  if (typeof window !== "undefined") {
    document.cookie = buildCookieString(
      "accessToken",
      token
    );
  }
};

/**
 * Read token from cookie
 */
export const getAuthToken = (): string | null => {
  if (typeof document === "undefined") {
    return null;
  }

  const match = document.cookie.match(
    /(^| )accessToken=([^;]+)/
  );

  return match
    ? decodeURIComponent(match[2])
    : null;
};

// ─────────────────────────────────────────────────────────────
// User Management
// ─────────────────────────────────────────────────────────────

/**
 * Save user in localStorage
 * Also save role cookie for fast access
 */
export const setUser = (user: User) => {
  if (typeof window !== "undefined") {
    localStorage.setItem(
      "user",
      JSON.stringify(user)
    );

    document.cookie = buildCookieString(
      "userRole",
      user.role.toUpperCase()
    );
  }
};

/**
 * Get user from localStorage
 */
export const getUser = (): User | null => {
  if (typeof window !== "undefined") {
    const user = localStorage.getItem("user");

    return user ? JSON.parse(user) : null;
  }

  return null;
};

/**
 * Get user role
 */
export const getUserRole = (): string | null => {
  const user = getUser();

  return user?.role || null;
};

// ─────────────────────────────────────────────────────────────
// Logout
// ─────────────────────────────────────────────────────────────

/**
 * Clear all auth data
 */
export const clearAuth = () => {
  if (typeof window !== "undefined") {
    localStorage.removeItem("user");

    deleteCookie("accessToken");
    deleteCookie("userRole");
  }
};

// ─────────────────────────────────────────────────────────────
// Auth Status
// ─────────────────────────────────────────────────────────────

/**
 * Check if user is authenticated
 */
export const isAuthenticated = (): boolean => {
  return !!getAuthToken();
};