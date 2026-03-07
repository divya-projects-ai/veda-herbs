import { apiFetch } from './api';

export function submitContact(body) {
  return apiFetch('/api/contact', {
    method: 'POST',
    body: JSON.stringify(body),
  });
}
