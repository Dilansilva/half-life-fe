// Authentication Service

import { apiClient } from '../utils/apiClient';
import { setToken, setUser, clearAuth, type User } from '../utils/authUtils';

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: User;
    token: string;
}

export interface AuthError {
    message: string;
}

// Login function
export const login = async (
    email: string,
    password: string
): Promise<{ success: boolean; error?: string }> => {
    const { data, error } = await apiClient.post<LoginResponse>(
        '/users/login',
        { email, password }
    );

    if (error) {
        return {
            success: false,
            error: error.message,
        };
    }

    if (data) {
        // Store token and user data
        setToken(data.token);
        setUser(data.user);

        return { success: true };
    }

    return {
        success: false,
        error: 'Unexpected error occurred',
    };
};

// Logout function
export const logout = (): void => {
    clearAuth();
};
