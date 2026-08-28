/**
 * Centralized API Configuration & Endpoints Registry
 * All frontend components should import API endpoints from this file.
 */

// Base Backend API URL (Uses environment variable or falls back to local server)
export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000/api';

// Central API Endpoints Map
export const API_ENDPOINTS = {
  // Auth & User Endpoints
  AUTH: {
    REGISTER: `${API_BASE_URL}/auth/register`,
    LOGIN: `${API_BASE_URL}/auth/login`,
    PROFILE: `${API_BASE_URL}/auth/profile`,
    GET_ALL_USERS: `${API_BASE_URL}/auth/users`,
    CREATE_USER: `${API_BASE_URL}/auth/users`,
    UPDATE_USER: (id) => `${API_BASE_URL}/auth/users/${id}`,
    DELETE_USER: (id) => `${API_BASE_URL}/auth/users/${id}`,
    UPDATE_PROFILE: `${API_BASE_URL}/users/profile`,
    FORGOT_PASSWORD: `${API_BASE_URL}/auth/forgot-password`,
    RESET_PASSWORD: (token) => `${API_BASE_URL}/auth/reset-password/${token}`,
    GOOGLE: `${API_BASE_URL}/auth/google`,
  },

  // Property Listings Endpoints
  PROPERTIES: {
    BASE: `${API_BASE_URL}/properties`,
    MAP_MARKERS: `${API_BASE_URL}/properties/map`,
    DETAILS: (id) => `${API_BASE_URL}/properties/${id}`,
    CREATE: `${API_BASE_URL}/properties`,
    UPDATE: (id) => `${API_BASE_URL}/properties/${id}`,
    DELETE: (id) => `${API_BASE_URL}/properties/${id}`,
  },

  // Saved Homes & Wishlist
  SAVED_HOMES: {
    BASE: `${API_BASE_URL}/saved-homes`,
    TOGGLE: (id) => `${API_BASE_URL}/saved-homes/${id}`,
  },

  // Inquiries & Tour Requests
  INQUIRIES: {
    BASE: `${API_BASE_URL}/inquiries`,
    AGENT_LIST: `${API_BASE_URL}/inquiries/agent`,
    UPDATE_STATUS: (id) => `${API_BASE_URL}/inquiries/${id}/status`,
  },

  // Agent Directory & Reviews
  AGENTS: {
    BASE: `${API_BASE_URL}/agents`,
    DETAILS: (id) => `${API_BASE_URL}/agents/${id}`,
    REVIEWS: (id) => `${API_BASE_URL}/agents/${id}/reviews`,
  },

  // Zestimate Home Valuation
  VALUATION: {
    ESTIMATE: `${API_BASE_URL}/valuation/estimate`,
  },

  // Landlord Rental Management
  RENTALS: {
    DASHBOARD: `${API_BASE_URL}/rentals/dashboard`,
    LEASES: `${API_BASE_URL}/rentals/leases`,
  },

  // Real Estate Blogs & Guides
  BLOGS: {
    BASE: `${API_BASE_URL}/blogs`,
    DETAILS: (id) => `${API_BASE_URL}/blogs/${id}`,
  },
};

export default API_ENDPOINTS;
