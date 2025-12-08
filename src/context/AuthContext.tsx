import React, { createContext, useContext, useState } from 'react';
import { api } from '../lib/api';

interface User {
    email: string;
    name?: string;
}

interface AuthContextType {
    user: User | null;
    login: (email: string, password: string) => Promise<void>;
    signup: (email: string, password: string, name: string) => Promise<void>;
    logout: () => void;
    isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [user, setUser] = useState<User | null>(() => {
        const storedUser = localStorage.getItem('user');
        return storedUser ? JSON.parse(storedUser) : null;
    });

    const login = async (email: string, password: string) => {
        try {
            await api.login(email, password);

            // Fetch full profile from session
            const session = await api.getSession();
            if (session?.user) {
                const userData = {
                    email: session.user.email,
                    name: session.user.name
                };
                setUser(userData);
                localStorage.setItem('user', JSON.stringify(userData));
            } else {
                // Fallback if session fetch fails but login succeeded
                const userData = { email };
                setUser(userData);
                localStorage.setItem('user', JSON.stringify(userData));
            }
        } catch (e) {
            console.error(e);
            throw e;
        }
    };

    const signup = async (email: string, password: string, name: string) => {
        await api.signup(email, password, name);
        await login(email, password);
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        // Call logout API if needed
    };

    return (
        <AuthContext.Provider value={{ user, login, signup, logout, isAuthenticated: !!user }}>
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};
