// Reusable HTTP Client with JWT Authentication

import { getToken } from './authUtils';

const BASE_URL = 'http://localhost:3000/api';

export interface ApiError {
    message: string;
    status?: number;
}

export interface ApiResponse<T> {
    data?: T;
    error?: ApiError;
}

// Generic API request function
export async function apiRequest<T>(
    endpoint: string,
    options: RequestInit = {}
): Promise<ApiResponse<T>> {
    try {
        const token = getToken();

        const headers: Record<string, string> = {
            'Content-Type': 'application/json',
        };

        // Merge any custom headers from options
        if (options.headers) {
            const customHeaders = options.headers as Record<string, string>;
            Object.assign(headers, customHeaders);
        }

        // Add Authorization header if token exists
        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const response = await fetch(`${BASE_URL}${endpoint}`, {
            ...options,
            headers,
        });

        const data = await response.json();

        if (!response.ok) {
            return {
                error: {
                    message: data.message || data.error || 'An error occurred',
                    status: response.status,
                },
            };
        }

        return { data };
    } catch (error) {
        return {
            error: {
                message: error instanceof Error ? error.message : 'Network error occurred',
            },
        };
    }
}

// Convenience methods
export const apiClient = {
    get: <T>(endpoint: string, options?: RequestInit) =>
        apiRequest<T>(endpoint, { ...options, method: 'GET' }),

    post: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
        apiRequest<T>(endpoint, {
            ...options,
            method: 'POST',
            body: JSON.stringify(body),
        }),

    put: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
        apiRequest<T>(endpoint, {
            ...options,
            method: 'PUT',
            body: JSON.stringify(body),
        }),

    patch: <T>(endpoint: string, body?: unknown, options?: RequestInit) =>
        apiRequest<T>(endpoint, {
            ...options,
            method: 'PATCH',
            body: JSON.stringify(body),
        }),

    delete: <T>(endpoint: string, options?: RequestInit) =>
        apiRequest<T>(endpoint, { ...options, method: 'DELETE' }),
};
