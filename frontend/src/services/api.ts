import axios from 'axios';
import { AuthRequest, AuthResponse, Student, Experiment, Assignment, Marks } from '../types';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 10000, // 10 second timeout
});

// Add request interceptor for debugging
api.interceptors.request.use(
  (config) => {
    console.log(`🔗 API Request: ${config.method?.toUpperCase()} ${config.baseURL}${config.url}`);
    return config;
  },
  (error) => {
    console.error('❌ Request interceptor error:', error);
    return Promise.reject(error);
  }
);

// Add JWT token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle responses and errors
api.interceptors.response.use(
  (response) => {
    console.log(`✅ API Response: ${response.status} ${response.config.url}`);
    return response;
  },
  (error) => {
    // Enhanced error handling and debugging
    if (error.code === 'ECONNABORTED') {
      console.error('❌ Network Error: Request timeout (10s)');
      error.message = 'Request timeout. Please check your connection and try again.';
    } else if (error.code === 'ERR_NETWORK') {
      console.error('❌ Network Error: Cannot connect to backend');
      console.error('🔍 Backend URL:', API_BASE_URL);
      error.message = 'Cannot connect to backend. Please ensure the backend is running on http://localhost:8080';
    } else if (error.code === 'ERR_CORS') {
      console.error('❌ Network Error: CORS issue');
      error.message = 'CORS error. Please check backend CORS configuration.';
    } else if (error.response) {
      // Server responded with error status
      console.error(`❌ API Error: ${error.response.status} ${error.response.config?.url}`);
      console.error('Error details:', error.response.data);
      
      if (error.response.status === 401) {
        localStorage.removeItem('token');
        window.location.href = '/login';
      }
    } else if (error.request) {
      // Request was made but no response received
      console.error('❌ Network Error: No response received');
      console.error('🔍 Request details:', error.request);
      error.message = 'No response from server. Please check if backend is running.';
    } else {
      // Something else happened
      console.error('❌ Unknown Error:', error.message);
    }
    
    return Promise.reject(error);
  }
);

// Auth API
export const authAPI = {
  login: (credentials: AuthRequest): Promise<AuthResponse> =>
    api.post('/auth/login', credentials).then(res => res.data),
  validateToken: (): Promise<void> =>
    api.get('/auth/validate').then(res => res.data),
};

// Students API
export const studentsAPI = {
  getAll: (): Promise<Student[]> =>
    api.get('/students').then(res => res.data),
  getById: (id: number): Promise<Student> =>
    api.get(`/students/${id}`).then(res => res.data),
  create: (student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Promise<Student> =>
    api.post('/students', student).then(res => res.data),
  update: (id: number, student: Omit<Student, 'id' | 'createdAt' | 'updatedAt'>): Promise<Student> =>
    api.put(`/students/${id}`, student).then(res => res.data),
  delete: (id: number): Promise<void> =>
    api.delete(`/students/${id}`).then(res => res.data),
};

// Experiments API
export const experimentsAPI = {
  getAll: (): Promise<Experiment[]> =>
    api.get('/experiments').then(res => res.data),
  getById: (id: number): Promise<Experiment> =>
    api.get(`/experiments/${id}`).then(res => res.data),
  create: (experiment: Omit<Experiment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Experiment> =>
    api.post('/experiments', experiment).then(res => res.data),
  update: (id: number, experiment: Omit<Experiment, 'id' | 'createdAt' | 'updatedAt'>): Promise<Experiment> =>
    api.put(`/experiments/${id}`, experiment).then(res => res.data),
  delete: (id: number): Promise<void> =>
    api.delete(`/experiments/${id}`).then(res => res.data),
};

// Assignments API
export const assignmentsAPI = {
  getAll: (): Promise<Assignment[]> =>
    api.get('/assignments').then(res => res.data),
  generate: (): Promise<{message: string; count: number; assignments: Assignment[]}> =>
    api.post('/assignments/generate').then(res => res.data),
  getByStudent: (studentId: number): Promise<Assignment[]> =>
    api.get(`/assignments/student/${studentId}`).then(res => res.data),
  getByExperiment: (experimentId: number): Promise<Assignment[]> =>
    api.get(`/assignments/experiment/${experimentId}`).then(res => res.data),
  getDistribution: (): Promise<Record<number, number>> =>
    api.get('/assignments/distribution').then(res => res.data),
};

// Marks API
export const marksAPI = {
  getAll: (): Promise<Marks[]> =>
    api.get('/marks').then(res => res.data),
  getByStudent: (studentId: number): Promise<Marks> =>
    api.get(`/marks/student/${studentId}`).then(res => res.data),
  createOrUpdate: (studentId: number, marks: Omit<Marks, 'id' | 'student' | 'total' | 'createdAt' | 'updatedAt'>): Promise<Marks> =>
    api.post(`/marks/student/${studentId}`, marks).then(res => res.data),
  delete: (studentId: number): Promise<void> =>
    api.delete(`/marks/student/${studentId}`).then(res => res.data),
  getStatistics: (): Promise<{ averageTotal: number; totalMarksCount: number }> =>
    api.get('/marks/statistics').then(res => res.data),
};

export default api;
