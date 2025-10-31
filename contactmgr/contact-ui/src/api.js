const API_BASE = 'http://127.0.0.1:8000/api';

async function http(method, path, body) {
  const res = await fetch(`${API_BASE}${path}`, {
    method,
    headers: { 'Content-Type': 'application/json' },
    body: body ? JSON.stringify(body) : undefined,
  });
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`${res.status} ${res.statusText}: ${text}`);
  }
  if (res.status === 204) return null;
  return res.json();
}

export const api = {
  // Contacts
  listContacts: () => http('GET', '/contacts/'),
  createContact: (data) => http('POST', '/contacts/', data),
  updateContact: (id, data) => http('PUT', `/contacts/${id}/`, data),
  deleteContact: (id) => http('DELETE', `/contacts/${id}/`),

  // Phones
  listPhones: () => http('GET', '/phones/'),
  createPhone: (data) => http('POST', '/phones/', data),
  updatePhone: (id, data) => http('PUT', `/phones/${id}/`, data),
  deletePhone: (id) => http('DELETE', `/phones/${id}/`),
};
