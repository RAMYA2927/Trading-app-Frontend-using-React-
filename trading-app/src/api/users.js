import { apiRequest } from './client';

export function registerUser(payload) {
  return apiRequest('/api/users/register', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getUser(id) {
  return apiRequest(`/api/users/${id}`);
}

export function getUserByUsername(username) {
  return apiRequest(`/api/users/username/${encodeURIComponent(username)}`);
}

export function deleteUser(id) {
  return apiRequest(`/api/users/${id}`, {
    method: 'DELETE',
  });
}
