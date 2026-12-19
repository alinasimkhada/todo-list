import axios from 'axios';

let authToken = null;

// Set or clear the authentication token in memory
export const setAuthToken = (token) => {
    authToken = token;
};

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add the token to protected API requests
api.interceptors.request.use(
    (config) => {
        if (authToken) {
            config.headers.Authorization = `Bearer ${authToken}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;