import Link from 'next/link';

export function LandingFooter() {
    return (
        <footer className="bg-zinc-50 dark:bg-zinc-950 border-t border-zinc-200 dark:border-zinc-800 py-12">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="w-6 h-6 bg-green-500 rounded-full" />
                            <span className="font-bold text-lg text-zinc-900 dark:text-white">BIOFOCUS</span>
                        </div>
                        <p className="text-sm text-zinc-500 dark:text-zinc-400 max-w-xs">
                            Master your environment. Optimize your mind. The first air quality monitor designed for high-performance work.
                        </p>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Product</h3>
                        <ul className="space-y-3">
                            <li><Link href="/download" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-green-500">Download</Link></li>
                            <li><Link href="/changelog" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-green-500">Changelog</Link></li>
                            <li><Link href="/docs" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-green-500">Docs</Link></li>
                        </ul>
                    </div>

                    <div>
                        <h3 className="text-sm font-semibold text-zinc-900 dark:text-white uppercase tracking-wider mb-4">Legal</h3>
                        <ul className="space-y-3">
                            <li><Link href="/privacy" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-green-500">Privacy</Link></li>
                            <li><Link href="/terms" className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-green-500">Terms</Link></li>
                        </ul>
                    </div>
                </div>
                <div className="mt-12 pt-8 border-t border-zinc-200 dark:border-zinc-800 text-center">
                    <p className="text-xs text-zinc-400">© 2025 BioFocus Inc. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}
