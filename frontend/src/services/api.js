import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

export const fetchProjects = async (params = {}) => {
  const response = await api.get('/api/projects', { params });
  return response.data;
};

export const sendContact = async (data) => {
  const response = await api.post('/api/contact', data);
  return response.data;
};

export default api;