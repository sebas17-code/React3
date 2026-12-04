
const API_URL = (
  import.meta.env.VITE_API_URL || ''
).replace(/\/$/, '');

async function request(endpoint, options = {}) {
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(
      data.message || 'Error al comunicarse con el servidor.'
    );
  }

  return data;
}

export const loginRequest = ({ correo, password, remember }) =>
  request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({
      email: correo,
      password,
      remember,
    }),
  });

export const logoutRequest = () =>
  request('/api/auth/logout', {
    method: 'POST',
  });
