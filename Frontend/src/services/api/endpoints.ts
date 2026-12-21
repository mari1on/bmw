/**
 * Centralized API Gateway endpoint paths
 * ---------------------------------------------------------------------------
 * Update these route paths to match your API Gateway mappings for the planned
 * backend microservices. Loyalty Service is part of the target architecture,
 * but its frontend endpoints have not been implemented yet:
 *   1. User Service
 *   2. Vehicle Service
 *   3. Reservation & Order Service
 *   4. Event Service
 *   5. Reclamation Service
 *   6. Maintenance Service
 *   7. Loyalty Service (frontend integration pending)
 */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/api/v1/auth/login',
    REGISTER: '/api/v1/auth/register',
    LOGOUT: '/api/v1/auth/logout',
    CURRENT_USER: '/api/v1/auth/me',
  },
  USER_SERVICE: {
    BASE: '/api/v1/users',
    BY_ID: (userId: string) => `/api/v1/users/${userId}`,
    PROFILE: (userId: string) => `/api/v1/users/${userId}/profile`,
    GARAGE: (userId: string) => `/api/v1/users/${userId}/garage`,
    GARAGE_ITEM: (userId: string, itemId: string) =>
      `/api/v1/users/${userId}/garage/${itemId}`,
    ROLE: (userId: string) => `/api/v1/users/${userId}/role`,
    STATUS: (userId: string) => `/api/v1/users/${userId}/status`,
  },
  VEHICLE_SERVICE: {
    BASE: '/api/v1/vehicles',
    BY_ID: (id: string) => `/api/v1/vehicles/${id}`,
    AVAILABILITY: (id: string) => `/api/v1/vehicles/${id}/availability`,
    STOCK: (id: string) => `/api/v1/vehicles/${id}/stock`,
    COMPARE: '/api/v1/vehicles/compare',
  },
  RESERVATION_ORDER_SERVICE: {
    BASE: '/api/v1/reservations-orders',
    BY_ID: (id: string) => `/api/v1/reservations-orders/${id}`,
    STATUS: (id: string) => `/api/v1/reservations-orders/${id}/status`,
    CANCEL: (id: string) => `/api/v1/reservations-orders/${id}/cancel`,
    SIMULATED_PAYMENT: (id: string) => `/api/v1/reservations-orders/${id}/pay`,
  },
  EVENT_SERVICE: {
    BASE: '/api/v1/events',
    BY_ID: (id: string) => `/api/v1/events/${id}`,
    REGISTER: (id: string) => `/api/v1/events/${id}/register`,
    UNREGISTER: (id: string) => `/api/v1/events/${id}/unregister`,
  },
  RECLAMATION_SERVICE: {
    BASE: '/api/v1/reclamations',
    BY_ID: (id: string) => `/api/v1/reclamations/${id}`,
    STATUS: (id: string) => `/api/v1/reclamations/${id}/status`,
    REPLY: (id: string) => `/api/v1/reclamations/${id}/replies`,
    SATISFACTION: (id: string) => `/api/v1/reclamations/${id}/satisfaction`,
  },
  MAINTENANCE_SERVICE: {
    BASE: '/api/v1/maintenance',
    BY_ID: (id: string) => `/api/v1/maintenance/${id}`,
    STATUS: (id: string) => `/api/v1/maintenance/${id}/status`,
  },
} as const;
