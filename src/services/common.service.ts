import api from './api';

export const commonService = {
    /**
     * Generic GET request
     * @param url - API endpoint
     * @param params - Query parameters
     */
    get: async <T>(url: string, params?: any): Promise<T> => {
        const response = await api.get<T>(url, { params });
        return response.data;
    },

    /**
     * Generic POST request
     * @param url - API endpoint
     * @param data - Request body payload
     */
    post: async <T>(url: string, data?: any): Promise<T> => {
        const response = await api.post<T>(url, data);
        return response.data;
    },

    /**
     * Generic PUT request (added for completeness)
     * @param url - API endpoint
     * @param data - Request body payload
     */
    put: async <T>(url: string, data?: any): Promise<T> => {
        const response = await api.put<T>(url, data);
        return response.data;
    },

    /**
     * Generic DELETE request (added for completeness)
     * @param url - API endpoint
     */
    delete: async <T>(url: string): Promise<T> => {
        const response = await api.delete<T>(url);
        return response.data;
    }
};
