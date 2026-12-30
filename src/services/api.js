
const BASE_URL =
  import.meta.env.VITE_API_URL || 'http://localhost:3000';

const API_URL = `${BASE_URL}/tokoh-sejarah`;
const AUTH_URL = `${BASE_URL}/auth`;
const AI_URL = `${BASE_URL}/ai`;

// ==============================
// CRUD TOKOH SEJARAH
// ==============================

export const getTokoh = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) throw new Error('Gagal mengambil data tokoh');
  return response.json();
};

export const tambahTokoh = async (data) => {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error('Gagal menambahkan tokoh');
  return response.json();
};

export const updateTokoh = async (id, data) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  if (!response.ok) throw new Error('Gagal mengubah tokoh');
  return response.json();
};

export const hapusTokoh = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: 'DELETE',
  });

  if (!response.ok) throw new Error('Gagal menghapus tokoh');
  return response.json();
};

// ==============================
// AUTH REGISTER
// ==============================

export const registerUser = async (data) => {
  const response = await fetch(`${AUTH_URL}/register`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Registrasi gagal');
  }

  return result;
};

// ==============================
// AUTH LOGIN
// ==============================

export const loginUser = async (data) => {
  const response = await fetch(`${AUTH_URL}/login`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Login gagal');
  }

  localStorage.setItem('accessToken', result.accessToken);

  return result;
};

// ==============================
// AUTH PROFILE (PRIVATE)
// ==============================

export const getProfile = async () => {
  const token = localStorage.getItem('accessToken');

  const response = await fetch(`${AUTH_URL}/profile`, {
    headers: {
      Authorization: `Bearer ${token}`,
    },
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(result.message || 'Gagal mengakses profil');
  }

  return result;
};

// ==============================
// LOGOUT
// ==============================

export const logoutUser = () => {
  localStorage.removeItem('accessToken');
};

// ==============================
// AI GENERATE TOKOH (PRIVATE)
// ==============================

export const generateTokohAI = async (deskripsi) => {
  const token = localStorage.getItem('accessToken');

  if (!token) {
    throw new Error('Silakan login terlebih dahulu');
  }

  const response = await fetch(`${AI_URL}/generate-tokoh`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${token}`,
    },
    body: JSON.stringify({ deskripsi }),
  });

  const result = await response.json();

  if (!response.ok) {
    const message = Array.isArray(result.message)
      ? result.message.join(', ')
      : result.message;

    throw new Error(message || 'Gagal menghasilkan data tokoh dengan AI');
  }

  return result.data;
};
