import api from './axios';

export const authApi = {
    register: (data) => api.post('/auth/register', data),
    login: (data) => api.post('/auth/login', data),
    getProfile: () => api.get('/auth/profile'),
};

export const scanApi = {
    scanImage: (formData) =>
        api.post('/scan', formData, { headers: { 'Content-Type': 'multipart/form-data' } }),
    getHistory: () => api.get('/scan/history'),
};

export const itemApi = {
    getAll: (query) => api.get('/items', { params: query }),
    getById: (id) => api.get(`/items/${id}`),
    create: (data) => api.post('/items', data),
    update: (id, data) => api.put(`/items/${id}`, data),
    delete: (id) => api.delete(`/items/${id}`),
};

export const cityApi = {
    getAll: () => api.get('/cities'),
    getById: (id) => api.get(`/cities/${id}`),
    create: (data) => api.post('/cities', data),
    update: (id, data) => api.put(`/cities/${id}`, data),
    delete: (id) => api.delete(`/cities/${id}`),
};

export const leaderboardApi = {
    get: (period = 'all') => api.get(`/leaderboard?period=${period}`),
};

export const dashboardApi = {
    getStats: () => api.get('/dashboard'),
};

export const adminApi = {
    getStats: () => api.get('/admin/stats'),
    getUsers: () => api.get('/admin/users'),
    deleteUser: (id) => api.delete(`/admin/users/${id}`),
};
