import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { ArrowLeft, LogOut, User } from 'lucide-react';

interface ProfileViewProps {
    onBack: () => void;
}

export const ProfileView: React.FC<ProfileViewProps> = ({ onBack }) => {
    const { user, logout } = useAuth();

    return (
        <div className="h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white flex flex-col font-mono">
            {/* Header */}
            <header className="flex items-center justify-between px-6 py-4 bg-white dark:bg-zinc-900 border-b border-gray-200 dark:border-zinc-800">
                <button
                    onClick={onBack}
                    className="p-2 -ml-2 rounded-full hover:bg-gray-100 dark:hover:bg-zinc-800 transition-colors"
                >
                    <ArrowLeft size={20} className="text-gray-500 dark:text-zinc-400" />
                </button>
                <h1 className="text-lg font-bold tracking-wider text-green-600 dark:text-green-500">PROFILE</h1>
                <div className="w-8" /> {/* Spacer for centering */}
            </header>

            {/* Content */}
            <main className="flex-grow p-6 flex flex-col items-center pt-12">
                <div className="w-32 h-32 bg-green-100 dark:bg-green-900/20 rounded-full flex items-center justify-center mb-6">
                    <User size={64} className="text-green-600 dark:text-green-500" />
                </div>

                <div className="w-full max-w-sm bg-white dark:bg-zinc-900 rounded-xl shadow-sm border border-gray-200 dark:border-zinc-800 p-6 space-y-4">
                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 dark:text-zinc-500 mb-1">
                            Full Name
                        </label>
                        <div className="text-lg font-medium">
                            {user?.name || 'BioFocus User'}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 dark:text-zinc-500 mb-1">
                            Email Address
                        </label>
                        <div className="text-lg font-medium break-all">
                            {user?.email || 'Unknown User'}
                        </div>
                    </div>

                    <div>
                        <label className="block text-xs font-bold uppercase text-gray-400 dark:text-zinc-500 mb-1">
                            Current Plan
                        </label>
                        <div className="flex items-center gap-2">
                            <span className="px-2 py-1 rounded bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 text-xs font-bold border border-green-200 dark:border-green-800">
                                FREE TIER
                            </span>
                        </div>
                    </div>

                    <div className="pt-4 border-t border-gray-100 dark:border-zinc-800">
                        <button
                            onClick={logout}
                            className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-lg bg-red-50 dark:bg-red-900/10 text-red-600 dark:text-red-400 font-bold hover:bg-red-100 dark:hover:bg-red-900/20 transition-colors"
                        >
                            <LogOut size={18} />
                            Sign Out
                        </button>
                    </div>
                </div>
            </main>
        </div>
    );
};
