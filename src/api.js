const configuredBaseUrl = import.meta.env.VITE_API_BASE_URL;

export const API_BASE_URL = (
  configuredBaseUrl || 'http://localhost:5000/api'
).replace(/\/$/, '');

const ADMIN_TOKEN_KEY = 'd4b-admin-access-token';

async function request(path, options = {}) {
  const response = await fetch(`${API_BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...(options.body ? { 'Content-Type': 'application/json' } : {}),
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => null);
  if (!response.ok) {
    const error = new Error(
      data?.error || `API request failed (${response.status}).`,
    );
    error.status = response.status;
    throw error;
  }
  return data;
}

export function listEvents() {
  return request('/events');
}

export function getEvent(eventId) {
  return request(`/events/${eventId}`);
}

export function registerForEvent(eventId, registration) {
  return request(`/events/${eventId}/registrations`, {
    method: 'POST',
    body: JSON.stringify(registration),
  });
}

export function loginAdmin(credentials) {
  return request('/admin/login', {
    method: 'POST',
    body: JSON.stringify(credentials),
  });
}

export function getCurrentAdmin(token) {
  return request('/admin/me', {
    headers: { Authorization: `Bearer ${token}` },
  });
}

function adminRequest(path, options = {}) {
  const token = getStoredAdminToken();
  if (!token) {
    const error = new Error('Please sign in as an administrator.');
    error.status = 401;
    return Promise.reject(error);
  }

  return request(path, {
    ...options,
    headers: {
      Authorization: `Bearer ${token}`,
      ...options.headers,
    },
  }).catch((error) => {
    if (error.status === 401) clearAdminToken();
    throw error;
  });
}

export function listEventParticipants(eventId) {
  return adminRequest(`/events/${eventId}/registrations`);
}

export function createEvent(event) {
  return adminRequest('/events', {
    method: 'POST',
    body: JSON.stringify(event),
  });
}

export function updateEvent(eventId, changes) {
  return adminRequest(`/events/${eventId}`, {
    method: 'PATCH',
    body: JSON.stringify(changes),
  });
}

export function getRegistration(registrationId) {
  return adminRequest(`/registrations/${registrationId}`);
}

export function updateRegistration(registrationId, changes) {
  return adminRequest(`/registrations/${registrationId}`, {
    method: 'PATCH',
    body: JSON.stringify(changes),
  });
}

export function cancelRegistration(registrationId) {
  return adminRequest(`/registrations/${registrationId}`, {
    method: 'DELETE',
  });
}

export function getStoredAdminToken() {
  return window.localStorage.getItem(ADMIN_TOKEN_KEY);
}

export function storeAdminToken(token) {
  window.localStorage.setItem(ADMIN_TOKEN_KEY, token);
}

export function clearAdminToken() {
  window.localStorage.removeItem(ADMIN_TOKEN_KEY);
}
