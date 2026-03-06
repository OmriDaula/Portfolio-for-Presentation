import axios from 'axios';

const API = axios.create({ baseURL: 'http://localhost:5002/api' });

// ---- Config ----
export const configAPI = {
    setKey: (apiKey) => API.post('/config', { apiKey }),
    getStatus: () => API.get('/config/status').then(r => r.data),
};

// ---- Weather ----
export const weatherAPI = {
    getCurrent: (city) => API.get(`/weather/${encodeURIComponent(city)}`).then(r => r.data),
    getForecast: (city) => API.get(`/weather/forecast/${encodeURIComponent(city)}`).then(r => r.data),
};

// ---- Favorites ----
export const favoritesAPI = {
    getAll: () => API.get('/favorites').then(r => r.data),
    add: (data) => API.post('/favorites', data).then(r => r.data),
    remove: (id) => API.delete(`/favorites/${id}`),
};

// ---- History ----
export const historyAPI = {
    getAll: () => API.get('/history').then(r => r.data),
    remove: (id) => API.delete(`/history/${id}`),
    clearAll: () => API.delete('/history'),
};
