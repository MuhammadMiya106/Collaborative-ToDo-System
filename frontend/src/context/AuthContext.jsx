import React from 'react';
import { createContext, useContext, useState } from 'react';

import { api, setAuthToken } from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
    const [user, setUser] = useState(null);
    const [ready, setReady] = useState(true);

    async function authenticate(mode, values) {
        const result = await api(`/auth/${mode}`, {
            method: 'POST',
            body: JSON.stringify(values)
        });

        setAuthToken(result.token);
        setUser(result.user);

        return result;
    }

    function logout() {
        setAuthToken(null);
        setUser(null);
    }

    return (
        <AuthContext.Provider
            value={{ user, ready, authenticate, logout }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext);