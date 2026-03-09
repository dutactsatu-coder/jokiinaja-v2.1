import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

export const api = axios.create({
  baseURL: API_BASE_URL,
});

export const getTestimonials = async () => {
  const response = await api.get('/testimonials');
  return response.data;
};

export const addTestimonial = async (testimonial) => {
  const response = await api.post('/testimonials', testimonial);
  return response.data;
};

export const loginAdmin = async (credentials) => {
  const response = await api.post('/auth/login', credentials);
  return response.data;
};