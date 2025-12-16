import React, { createContext, useState, useContext, useEffect } from 'react';
import { loginUser, STORAGE_KEYS, initializeData } from '../utils/storage';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Initialize default data if not present
        initializeData();

        // Check for existing session
        const storedUser = localStorage.getItem(STORAGE_KEYS.CURRENT_USER);
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setLoading(false);
    }, []);

    const login = (username, password) => {
        const foundUser = loginUser(username, password);
        if (foundUser) {
            setUser(foundUser);
            localStorage.setItem(STORAGE_KEYS.CURRENT_USER, JSON.stringify(foundUser));
            return true;
        }
        return false;
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem(STORAGE_KEYS.CURRENT_USER);
    };

    return (
        <AuthContext.Provider value={{ user, login, logout, loading }}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
