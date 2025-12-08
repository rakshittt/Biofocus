import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

export const AuthView: React.FC = () => {
    const { login, signup } = useAuth();
    const [isLogin, setIsLogin] = useState(true);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            if (isLogin) {
                await login(email, password);
            } else {
                await signup(email, password, name);
            }
        } catch (err) {
            setError("Authentication failed. Please check your credentials.");
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="h-screen flex items-center justify-center bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white font-mono">
            <div className="w-full max-w-md p-8 bg-white dark:bg-zinc-900 rounded-lg shadow-lg border border-gray-200 dark:border-zinc-800">
                <h1 className="text-2xl font-bold mb-6 text-center text-green-600 dark:text-green-500 tracking-wider">
                    BIOFOCUS
                </h1>

                <h2 className="text-lg font-bold mb-4 text-center">
                    {isLogin ? "Welcome Back" : "Create Account"}
                </h2>

                {error && (
                    <div className="mb-4 p-3 bg-red-100 dark:bg-red-900/30 border border-red-200 dark:border-red-800 text-red-600 dark:text-red-400 text-xs rounded">
                        {error}
                    </div>
                )}

                <form onSubmit={handleSubmit} className="space-y-4">
                    {!isLogin && (
                        <div>
                            <label className="block text-xs font-bold mb-1 uppercase text-gray-500 dark:text-zinc-500">Name</label>
                            <input
                                type="text"
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded p-2 text-sm outline-none focus:border-green-500 transition-colors"
                                required
                            />
                        </div>
                    )}
                    <div>
                        <label className="block text-xs font-bold mb-1 uppercase text-gray-500 dark:text-zinc-500">Email</label>
                        <input
                            type="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded p-2 text-sm outline-none focus:border-green-500 transition-colors"
                            required
                        />
                    </div>
                    <div>
                        <label className="block text-xs font-bold mb-1 uppercase text-gray-500 dark:text-zinc-500">Password</label>
                        <input
                            type="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full bg-gray-50 dark:bg-zinc-800 border border-gray-200 dark:border-zinc-700 rounded p-2 text-sm outline-none focus:border-green-500 transition-colors"
                            required
                        />
                    </div>

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 rounded transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                        {loading ? "Processing..." : (isLogin ? "Login" : "Sign Up")}
                    </button>
                </form>

                <div className="mt-6 text-center text-xs">
                    <button
                        onClick={() => setIsLogin(!isLogin)}
                        className="text-gray-500 dark:text-zinc-500 hover:text-green-600 dark:hover:text-green-400 underline"
                    >
                        {isLogin ? "Need an account? Sign up" : "Already have an account? Login"}
                    </button>
                </div>
            </div>
        </div>
    );
};
