import axios from 'axios';

const API_URL = 'http://localhost:8000/api';

// Create axios instance with default config
const client = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
    }
});

// Helper function for API calls to maintain existing structure
const api = {
    async get(endpoint) {
        try {
            const response = await client.get(endpoint);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    async post(endpoint, data) {
        try {
            const response = await client.post(endpoint, data);
            return response.data;
        } catch (error) {
            handleError(error);
        }
    },

    async postWithAuth(endpoint, data, token) {
        try {
            const response = await client.post(endpoint, data, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return response.data;
        } catch (error) {
            handleError(error);
        }
    }
};

const handleError = (error) => {
    if (error.response) {
        // The request was made and the server responded with a status code
        // that falls out of the range of 2xx
        throw new Error(error.response.data.message || `HTTP error! status: ${error.response.status}`);
    } else if (error.request) {
        // The request was made but no response was received
        throw new Error('No response received from server');
    } else {
        // Something happened in setting up the request that triggered an Error
        throw new Error(error.message);
    }
};

// API Service Functions
export const apiService = {
    // Test connection
    test: () => api.get('/test'),

    // Contact form
    submitContact: (contactData) => api.post('/contact', contactData),

    // Skills
    getSkills: () => api.get('/skills'),

    // Contact Settings
    getContactSettings: () => api.get('/contact-settings'),

    // Projects
    getProjects: () => api.get('/projects'),

    // Auth
    login: (credentials) => api.post('/login', credentials),
    logout: async () => {
        const token = localStorage.getItem('auth_token');
        if (token) {
            await api.postWithAuth('/logout', {}, token);
        }
        localStorage.removeItem('auth_token');
        localStorage.removeItem('user');
    },
    getUser: async () => {
        const token = localStorage.getItem('auth_token');
        if (!token) return null;

        try {
            const response = await api.postWithAuth('/user', {}, token);
            return response.data.user;
        } catch (error) {
            return null;
        }
    },
};

// Helper functions
export const isAuthenticated = () => {
    return !!localStorage.getItem('auth_token');
};

export const getCurrentUser = () => {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
};

export default apiService;