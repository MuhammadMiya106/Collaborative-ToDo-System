const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:5000/api';

let authToken = null;

export const setAuthToken = (token) => {
    authToken = token;
};

export async function api(path, options = {}) {
    const headers = {
        'Content-Type': 'application/json',
        ...(options.headers || {})
    };

    if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
    }

    let response;

    try {
        response = await fetch(`${API_URL}${path}`, {
            ...options,
            headers
        });
    } catch {
        throw new Error('Cannot reach the server. Check that the backend is running.');
    }

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
        throw new Error(data.message || `Request failed (${response.status}).`);
    }

    return data;
}