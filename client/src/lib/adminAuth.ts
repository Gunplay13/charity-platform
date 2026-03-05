/**
 * Admin Authentication Helper
 * Provides functions to manage admin JWT token in localStorage
 */

const ADMIN_TOKEN_KEY = 'adminToken';
const ADMIN_USER_KEY = 'adminUser';

/**
 * Get the admin JWT token from localStorage
 */
export function getToken(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(ADMIN_TOKEN_KEY);
}

/**
 * Set the admin JWT token in localStorage
 */
export function setToken(token: string): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ADMIN_TOKEN_KEY, token);
}

/**
 * Remove the admin JWT token from localStorage
 */
export function removeToken(): void {
  if (typeof window === 'undefined') return;
  localStorage.removeItem(ADMIN_TOKEN_KEY);
  localStorage.removeItem(ADMIN_USER_KEY);
}

/**
 * Check if admin is authenticated
 */
export function isAuthenticated(): boolean {
  const token = getToken();
  return !!token;
}

/**
 * Get stored admin user data
 */
export function getAdminUser(): AdminUser | null {
  if (typeof window === 'undefined') return null;
  const userStr = localStorage.getItem(ADMIN_USER_KEY);
  if (!userStr) return null;
  try {
    return JSON.parse(userStr);
  } catch {
    return null;
  }
}

/**
 * Set admin user data in localStorage
 */
export function setAdminUser(user: AdminUser): void {
  if (typeof window === 'undefined') return;
  localStorage.setItem(ADMIN_USER_KEY, JSON.stringify(user));
}

/**
 * Clear all admin auth data
 */
export function clearAuth(): void {
  removeToken();
  localStorage.removeItem(ADMIN_USER_KEY);
}

/**
 * Redirect to login page
 */
export function redirectToLogin(): void {
  if (typeof window === 'undefined') return;
  window.location.href = '/admin/login';
}

/**
 * Redirect to dashboard
 */
export function redirectToDashboard(): void {
  if (typeof window === 'undefined') return;
  window.location.href = '/admin/dashboard';
}

// Types
export interface AdminUser {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: string;
  permissions?: string[];
}

export interface LoginResponse {
  success: boolean;
  data?: AdminUser;
  token?: string;
  error?: string;
}
