import { LandingNav } from "../../components/LandingNav";
import { LandingFooter } from "../../components/LandingFooter";

export default function Docs() {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white flex flex-col">
            <LandingNav />
            <main className="flex-grow pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Documentation</h1>
                <p className="text-xl text-zinc-600 dark:text-zinc-400 mb-8">
                    Learn how to get the most out of BioFocus.
                </p>
                <div className="grid gap-6 md:grid-cols-2">
                    <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-green-500 transition-colors">
                        <h2 className="text-xl font-bold mb-2">Getting Started</h2>
                        <p className="text-zinc-500 dark:text-zinc-400">Installation guides for macOS and Windows.</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-green-500 transition-colors">
                        <h2 className="text-xl font-bold mb-2">Understanding Brain Score</h2>
                        <p className="text-zinc-500 dark:text-zinc-400">How we calculate your cognitive performance metrics.</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-green-500 transition-colors">
                        <h2 className="text-xl font-bold mb-2">Integrations</h2>
                        <p className="text-zinc-500 dark:text-zinc-400">Connect with Slack and Microsoft Teams.</p>
                    </div>
                    <div className="p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 hover:border-green-500 transition-colors">
                        <h2 className="text-xl font-bold mb-2">Troubleshooting</h2>
                        <p className="text-zinc-500 dark:text-zinc-400">Common issues and how to resolve them.</p>
                    </div>
                </div>
            </main>
            <LandingFooter />
        </div>
    );
}
