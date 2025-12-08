import React, { createContext, useContext, useEffect, useState } from 'react';

type Theme = 'light' | 'dark';

interface ThemeContextType {
    theme: Theme;
    toggleTheme: () => void;
}

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [theme, setTheme] = useState<Theme>(() => {
        const saved = localStorage.getItem("flowstate_theme");
        return (saved as Theme) || 'dark'; // Default to dark
    });

    useEffect(() => {
        const root = window.document.documentElement;
        console.log("Theme changing to:", theme); // Debug log
        root.classList.remove('light', 'dark');
        root.classList.add(theme);
        console.log("Class list:", root.classList.toString()); // Debug log
        localStorage.setItem("flowstate_theme", theme);
    }, [theme]);

    const toggleTheme = () => {
        console.log("Toggle clicked. Current:", theme); // Debug log
        setTheme(prev => prev === 'dark' ? 'light' : 'dark');
    };

    return (
        <ThemeContext.Provider value={{ theme, toggleTheme }}>
            {children}
        </ThemeContext.Provider>
    );
};

export const useTheme = () => {
    const context = useContext(ThemeContext);
    if (context === undefined) {
        throw new Error('useTheme must be used within a ThemeProvider');
    }
    return context;
};
