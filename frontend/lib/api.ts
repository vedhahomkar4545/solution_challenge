import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000';

export const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Models API
export const modelsAPI = {
  list: () => api.get('/api/models/'),
  get: (id: string) => api.get(`/api/models/${id}`),
  upload: (data: any) => api.post('/api/models/upload', data),
};

// Predictions API
export const predictionsAPI = {
  predict: (data: any) => api.post('/api/predictions/predict', data),
};

// Counterfactuals API
export const counterfactualsAPI = {
  generate: (data: any) => api.post('/api/counterfactuals/generate', data),
};

// Fairness API
export const fairnessAPI = {
  indiaSpecific: (data: any) => api.post('/api/fairness/india-specific', data),
};

// FairHire API
export const fairhireAPI = {
  check: (data: any) => api.post('/api/fairhire/check', data),
};

// Explainability API
export const explainAPI = {
  explain: (data: any) => api.post('/api/explain/', data),
};
