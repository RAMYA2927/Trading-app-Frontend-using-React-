import { apiRequest } from './client';

export function getQuote(symbol) {
  return apiRequest(`/api/stocks/quote/${encodeURIComponent(symbol)}`);
}
