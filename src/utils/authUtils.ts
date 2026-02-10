// JWT Token and User Management Utilities

const TOKEN_KEY = 'token';
const USER_KEY = 'user';

export interface User {
    id: number;
    name: string;
    address: string;
    email: string;
    user_type: string;
    created_at: string;
}

// Token Management
export const setToken = (token: string): void => {
    localStorage.setItem(TOKEN_KEY, token);
};

export const getToken = (): string | null => {
    return localStorage.getItem(TOKEN_KEY);
};

export const removeToken = (): void => {
    localStorage.removeItem(TOKEN_KEY);
};

// User Management
export const setUser = (user: User): void => {
    localStorage.setItem(USER_KEY, JSON.stringify(user));
};

export const getUser = (): User | null => {
    const userStr = localStorage.getItem(USER_KEY);
    if (!userStr) return null;

    try {
        return JSON.parse(userStr) as User;
    } catch (error) {
        console.error('Failed to parse user data:', error);
        return null;
    }
};

export const removeUser = (): void => {
    localStorage.removeItem(USER_KEY);
};

// Authentication Check
export const isAuthenticated = (): boolean => {
    const token = getToken();
    return !!token;
};

// Clear All Auth Data
export const clearAuth = (): void => {
    removeToken();
    removeUser();
};
