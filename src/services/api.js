// Use proxy in development, relative URL in production (nginx handles proxy)
const API_BASE_URL = '/api';

// Helper function for API calls
const apiCall = async (endpoint, options = {}) => {
  const url = `${API_BASE_URL}${endpoint}`;
  const config = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    throw error;
  }
};

// User API
export const userAPI = {
  register: (email, password) =>
    apiCall('/users/register', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  confirm: (token) =>
    apiCall(`/users/confirm?token=${token}`),

  login: (email, password) =>
    apiCall('/users/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),
};

// Category API
export const categoryAPI = {
  list: () =>
    apiCall('/categories'),

  create: (name) =>
    apiCall('/categories', {
      method: 'POST',
      body: JSON.stringify({ name }),
    }),
};

// Note API
export const noteAPI = {
  create: (noteData) =>
    apiCall('/notes', {
      method: 'POST',
      body: JSON.stringify(noteData),
    }),

  list: (params) => {
    const queryParams = new URLSearchParams();
    if (params.userId) queryParams.append('userId', params.userId);
    if (params.search) queryParams.append('search', params.search);
    if (params.status) queryParams.append('status', params.status);
    if (params.categoryId) queryParams.append('categoryId', params.categoryId);

    return apiCall(`/notes?${queryParams.toString()}`);
  },

  get: (id) =>
    apiCall(`/notes/${id}`),

  update: (id, noteData) =>
    apiCall(`/notes/${id}`, {
      method: 'PUT',
      body: JSON.stringify(noteData),
    }),

  delete: (id) =>
    apiCall(`/notes/${id}`, {
      method: 'DELETE',
    }),
};
