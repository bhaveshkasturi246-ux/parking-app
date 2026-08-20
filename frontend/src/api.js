import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5001/api', // Must be port 5001
});

API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const loginUser = (formData) => API.post('/auth/login', formData);
export const registerUser = (formData) => API.post('/auth/register', formData);
export const fetchSlots = () => API.get('/slots');
export const seedSlots = () => API.post('/slots/seed');
export const reserveSlot = (id) => API.put(`/slots/${id}/book`);

export default API;