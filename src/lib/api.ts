// API Client for CablePay Backend
const API_URL = (import.meta as any).env?.VITE_API_URL || 'http://localhost:3001/api';

class ApiClient {
    private baseURL: string;

    constructor() {
        this.baseURL = API_URL;
    }

    getToken() {
        return localStorage.getItem('token');
    }

    setToken(token: string) {
        localStorage.setItem('token', token);
    }

    removeToken() {
        localStorage.removeItem('token');
    }

    async request(endpoint: string, options: RequestInit = {}) {
        const token = this.getToken();
        const headers: HeadersInit = {
            'Content-Type': 'application/json',
            ...options.headers,
        };

        if (token) {
            headers['Authorization'] = `Bearer ${token}`;
        }

        const config: RequestInit = {
            ...options,
            headers,
        };

        // Ensure endpoint starts with /
        const path = endpoint.startsWith('/') ? endpoint : `/${endpoint}`;
        const url = `${this.baseURL}${path}`;

        try {
            const response = await fetch(url, config);

            if (!response.ok) {
                let errorMessage = `Request failed (${response.status})`;
                try {
                    const errorData = await response.json();
                    const details = errorData.error || errorData.message;
                    if (details) {
                        errorMessage = `${details} (${response.status})`;
                    }
                } catch (e) {
                    // Not a JSON error response
                }
                console.error(`API Error: ${errorMessage}`);
                throw new Error(errorMessage);
            }

            // Handle non-JSON responses (like Excel downloads)
            const contentType = response.headers.get('content-type');
            if (contentType && contentType.includes('application/json')) {
                return response.json();
            }

            return response;
        } catch (error: any) {
            console.error('Fetch error:', error);
            throw error;
        }
    }

    async get(endpoint: string) {
        return this.request(endpoint, { method: 'GET' });
    }

    async post(endpoint: string, data: any) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data),
        });
    }

    async put(endpoint: string, data: any) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data),
        });
    }

    async delete(endpoint: string) {
        return this.request(endpoint, { method: 'DELETE' });
    }
}

export const apiClient = new ApiClient();
