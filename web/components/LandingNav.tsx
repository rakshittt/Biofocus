"use client";

import Link from 'next/link';
import { useSession, signOut } from "next-auth/react";
import { LogOut, User } from "lucide-react";

export function LandingNav() {
    const { data: session } = useSession();

    return (
        <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-black/80 backdrop-blur-md border-b border-zinc-200 dark:border-zinc-800">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16 items-center">
                    <Link href="/" className="flex-shrink-0 flex items-center gap-2">
                        <div className="w-8 h-8 bg-green-500 rounded-full shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
                        <span className="font-bold text-xl tracking-wider text-zinc-900 dark:text-white">
                            BIO<span className="text-green-600 dark:text-green-500">FOCUS</span>
                        </span>
                    </Link>

                    <div className="hidden md:flex items-center space-x-8">
                        <Link href="#features" className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                            Features
                        </Link>
                        <Link href="/map" className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                            Live Map
                        </Link>
                        <Link href="/blog" className="text-sm font-medium text-zinc-600 dark:text-zinc-400 hover:text-green-600 dark:hover:text-green-400 transition-colors">
                            Science
                        </Link>
                    </div>

                    <div>
                        {session ? (
                            <div className="flex items-center gap-4">
                                <div className="flex items-center gap-2 text-sm font-medium text-zinc-900 dark:text-white">
                                    <div className="w-8 h-8 rounded-full bg-zinc-100 dark:bg-zinc-800 flex items-center justify-center">
                                        <User className="w-4 h-4 text-zinc-500" />
                                    </div>
                                    <span className="hidden sm:inline">{session.user?.name || "User"}</span>
                                </div>
                                <button
                                    onClick={() => signOut()}
                                    className="p-2 text-zinc-500 hover:text-red-500 transition-colors"
                                    title="Sign Out"
                                >
                                    <LogOut className="w-5 h-5" />
                                </button>
                            </div>
                        ) : (
                            <Link
                                href="/auth/signin"
                                className="px-4 py-2 rounded-full bg-zinc-900 dark:bg-white text-white dark:text-black text-sm font-bold hover:opacity-90 transition-opacity"
                            >
                                Sign In
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}
