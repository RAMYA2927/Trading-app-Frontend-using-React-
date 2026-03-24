import { apiRequest } from './client';

export function buyStock(payload) {
  return apiRequest('/api/trading/buy', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function sellStock(payload) {
  return apiRequest('/api/trading/sell', {
    method: 'POST',
    body: JSON.stringify(payload),
  });
}

export function getPortfolio(userId) {
  return apiRequest(`/api/trading/portfolio/${userId}`);
}

export function getTransactions(userId) {
  return apiRequest(`/api/trading/transactions/${userId}`);
}
