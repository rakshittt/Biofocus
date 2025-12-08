import { LandingNav } from "../../components/LandingNav";
import { LandingFooter } from "../../components/LandingFooter";

export default function Changelog() {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white flex flex-col">
            <LandingNav />
            <main className="flex-grow pt-32 pb-12 px-4 sm:px-6 lg:px-8 max-w-4xl mx-auto w-full">
                <h1 className="text-4xl font-bold mb-8">Changelog</h1>
                <div className="space-y-12">
                    <div className="border-l-2 border-zinc-200 dark:border-zinc-800 pl-8 relative">
                        <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-green-500 ring-4 ring-white dark:ring-black" />
                        <h2 className="text-2xl font-bold mb-2">v1.0.0 - Initial Release</h2>
                        <p className="text-zinc-500 dark:text-zinc-400 mb-4">December 8, 2024</p>
                        <ul className="list-disc list-inside space-y-2 text-zinc-600 dark:text-zinc-300">
                            <li>Initial launch of BioFocus for macOS and Windows.</li>
                            <li>Real-time CO2 monitoring and Brain Score analysis.</li>
                            <li>Smart notifications based on cognitive impact.</li>
                            <li>Location-aware tracking for multiple environments.</li>
                        </ul>
                    </div>
                </div>
            </main>
            <LandingFooter />
        </div>
    );
}
