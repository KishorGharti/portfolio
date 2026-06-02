import axios from 'axios';
import { API_BASE_URL } from '../constants';

const api = axios.create({
  baseURL: API_BASE_URL,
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
