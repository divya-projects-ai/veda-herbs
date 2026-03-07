import { apiFetch } from './api';

export function getCheckoutSettings() {
  return apiFetch('/api/checkout/settings');
}

export function createWhatsAppRedirect(body) {
  return apiFetch('/api/checkout/whatsapp-redirect', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}
