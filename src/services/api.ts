import axios, { AxiosError } from 'axios';
import { message } from 'antd';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Request Interceptor
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Response Interceptor
api.interceptors.response.use(
    (response) => {
        return response;
    },
    (error: AxiosError) => {
        const status = error.response?.status;
        const data = error.response?.data as any;

        if (status === 401) {
            localStorage.removeItem('token');
            localStorage.removeItem('isAuthenticated');
            window.location.href = '/login';
            message.error('Session expired. Please login again.');
        } else if (status === 403) {
            message.error('You do not have permission to perform this action.');
        } else if (status === 400) {
            message.error(data?.message || 'Bad Request');
        } else if (status === 404) {
            message.error('Resource not found');
        } else if (status === 500) {
            message.error('Server error. Please try again later.');
        } else {
            message.error(error.message || 'Something went wrong');
        }

        return Promise.reject(error);
    }
);

export default api;
