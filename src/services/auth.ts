import { loadUserInfo } from './userInfo';

const API_BASE_URL = '/api';

export const login = async (email: string, password: string) => {
  const response = await fetch(`${API_BASE_URL}/auth`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ email, password }),
  });

  if (!response.ok) {
    throw new Error('Ошибка авторизации');
  }

  const tokens = await response.json();

  localStorage.setItem('accessToken', tokens.access);
  localStorage.setItem('refreshToken', tokens.refreshToken);
  return tokens;
};

export const register = async (payload: { email: string; password: string; username: string }) => {
  const response = await fetch(`${API_BASE_URL}/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(payload),
  });

  if (!response.ok) {
    throw new Error('Ошибка регистрации');
  }

  const tokens = await response.json();

  localStorage.setItem('accessToken', tokens.access);
  localStorage.setItem('refreshToken', tokens.refreshToken);
  return tokens;
};

export const refresh = async () => {
  const refreshToken = localStorage.getItem('refreshToken');
  if (!refreshToken) return null;
  const response = await fetch(`${API_BASE_URL}/refresh`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ refreshToken }),
  });

  if (!response.ok) {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    return null;
  }

  const tokens = await response.json();

  if (!tokens?.access || !tokens?.refreshToken) {
    localStorage.removeItem('accessToken');
    localStorage.removeItem('refreshToken');
    return null;
  }

  localStorage.setItem('accessToken', tokens.access);
  localStorage.setItem('refreshToken', tokens.refreshToken);
  return tokens;
};

export const logout = async () => {
  const refreshToken = localStorage.getItem('refreshToken');

  if (refreshToken) {
    fetch(`${API_BASE_URL}/logout`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ refreshToken }),
    });
  }

  loadUserInfo();

  localStorage.clear();
};
