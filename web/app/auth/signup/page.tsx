"use client";

import { useState } from "react";
import { signIn } from "next-auth/react";
import { LandingNav } from "../../../components/LandingNav";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Loader2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function SignUp() {
    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const router = useRouter();

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setIsLoading(true);

        try {
            // 1. Create User
            const res = await fetch("/api/signup", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name, email, password }),
            });

            if (!res.ok) {
                const data = await res.json();
                throw new Error(data.error || "Signup failed");
            }

            toast.success("Account created successfully!");

            // 2. Auto-login
            const result = await signIn("credentials", {
                redirect: false,
                email,
                password,
            });

            if (result?.error) {
                throw new Error("Login failed after signup");
            }

            // 3. Redirect
            router.push("/");
            router.refresh();

        } catch (err: any) {
            toast.error(err.message);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white flex flex-col lg:flex-row">
            <LandingNav />

            {/* Left Side - Visuals (hidden on mobile) */}
            <div className="hidden lg:flex lg:w-1/2 relative bg-black items-center justify-center overflow-hidden">
                <div className="absolute inset-0 z-0">
                    <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-emerald-500/20 rounded-full blur-[120px] opacity-60" />
                    <div className="absolute top-0 left-0 w-[400px] h-[400px] bg-purple-500/10 rounded-full blur-[100px] opacity-40" />
                </div>

                <div className="relative z-10 p-12 max-w-lg text-white">
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8 }}
                    >
                        <h2 className="text-4xl font-bold mb-6 leading-tight">
                            "The Brain Score feature completely changed how I manage my deep work."
                        </h2>
                        <div className="flex items-center gap-4">
                            <img
                                src="https://api.dicebear.com/7.x/avataaars/svg?seed=Michael"
                                alt="User"
                                className="w-12 h-12 rounded-full border-2 border-green-500"
                            />
                            <div>
                                <p className="font-bold">Michael Chen</p>
                                <p className="text-zinc-400 text-sm">Product Designer @ FlowState</p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </div>

            {/* Right Side - Form */}
            <div className="flex-1 flex items-center justify-center p-4 sm:p-12 lg:p-24 bg-white dark:bg-black">
                <div className="w-full max-w-md space-y-8">
                    <div className="text-center lg:text-left">
                        <motion.h2
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="mt-6 text-3xl font-bold tracking-tight"
                        >
                            Create your account
                        </motion.h2>
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.1 }}
                            className="mt-2 text-sm text-zinc-600 dark:text-zinc-400"
                        >
                            Already have an account?{" "}
                            <Link href="/auth/signin" className="font-medium text-green-600 hover:text-green-500">
                                Sign in
                            </Link>
                        </motion.p>
                    </div>

                    <motion.form
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.2 }}
                        className="mt-8 space-y-6"
                        onSubmit={handleSubmit}
                    >
                        <div className="space-y-4">
                            <div>
                                <label htmlFor="name" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                                    Full Name
                                </label>
                                <input
                                    id="name"
                                    name="name"
                                    type="text"
                                    autoComplete="name"
                                    required
                                    className="block w-full rounded-lg border border-zinc-300 dark:border-zinc-800 px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-500 focus:border-green-500 focus:ring-green-500 sm:text-sm bg-zinc-50 dark:bg-zinc-900"
                                    placeholder="John Doe"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                            <div>
                                <label htmlFor="email-address" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                                    Email address
                                </label>
                                <input
                                    id="email-address"
                                    name="email"
                                    type="email"
                                    autoComplete="email"
                                    required
                                    className="block w-full rounded-lg border border-zinc-300 dark:border-zinc-800 px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-500 focus:border-green-500 focus:ring-green-500 sm:text-sm bg-zinc-50 dark:bg-zinc-900"
                                    placeholder="name@example.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                            <div>
                                <label htmlFor="password" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300 mb-1">
                                    Password
                                </label>
                                <input
                                    id="password"
                                    name="password"
                                    type="password"
                                    autoComplete="new-password"
                                    required
                                    className="block w-full rounded-lg border border-zinc-300 dark:border-zinc-800 px-4 py-3 text-zinc-900 dark:text-white placeholder-zinc-500 focus:border-green-500 focus:ring-green-500 sm:text-sm bg-zinc-50 dark:bg-zinc-900"
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    disabled={isLoading}
                                />
                            </div>
                        </div>

                        <div>
                            <button
                                type="submit"
                                disabled={isLoading}
                                className="group relative flex w-full justify-center items-center gap-2 rounded-lg border border-transparent bg-green-600 py-3 px-4 text-sm font-bold text-white hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-green-500 focus:ring-offset-2 disabled:opacity-70 disabled:cursor-not-allowed transition-all"
                            >
                                {isLoading && <Loader2 className="animate-spin h-4 w-4" />}
                                {isLoading ? "Creating account..." : "Sign Up"}
                                {!isLoading && <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />}
                            </button>
                        </div>
                    </motion.form>
                </div>
            </div>
        </div>
    );
}
