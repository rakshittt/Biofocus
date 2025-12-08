import { LandingNav } from '../../components/LandingNav';
import { LandingFooter } from '../../components/LandingFooter';

export default function DownloadPage() {
    return (
        <div className="min-h-screen bg-white dark:bg-black text-zinc-900 dark:text-white">
            <LandingNav />

            <main className="pt-32 pb-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                    <h1 className="text-4xl md:text-6xl font-bold mb-6">
                        Get <span className="text-green-600">BioFocus</span>
                    </h1>
                    <p className="text-xl text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto mb-16">
                        Choose your platform to start optimizing your environment and productivity today.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
                        {/* macOS Card */}
                        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 hover:border-green-500 transition-colors relative group">
                            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white dark:bg-black px-4 py-1 rounded-full border border-zinc-200 dark:border-zinc-800 text-sm font-medium text-zinc-500">
                                Recommended for you
                            </div>
                            <div className="mb-6">
                                <svg className="w-16 h-16 mx-auto text-zinc-900 dark:text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.8-1.31.05-2.3-1.23-3.14-2.47-1.71-2.45-3.03-6.93-1.27-9.99 0.85-1.47 2.37-2.4 4.02-2.43 1.28-.03 2.49.86 3.27.86 0.78 0 2.24-1.07 3.79-0.91 0.64.03 2.44.26 3.59 1.95-3.1 1.89-2.57 6.97 0.35 8.51zm-3.33-14.3c0.7-0.85 1.17-2.02 1.04-3.2-1.01.04-2.23.67-2.95 1.51-0.65.75-1.21 1.97-1.06 3.14 1.13.09 2.28-0.6 2.97-1.45z" /></svg>
                            </div>
                            <h2 className="text-2xl font-bold mb-2">macOS</h2>
                            <p className="text-zinc-500 mb-8">Requires macOS 11.0 or later</p>

                            <div className="space-y-3">
                                <a href="https://github.com/rakshittt/Biofocus/releases/download/v1.1.0/BioFocus_1.1.0_aarch64.dmg" className="block w-full py-3 px-4 rounded-xl bg-zinc-900 dark:bg-white text-white dark:text-black font-bold hover:opacity-90 transition-opacity">
                                    Download for Apple Silicon
                                    <span className="block text-xs font-normal opacity-70">M1, M2, M3 chips</span>
                                </a>
                                <a href="https://github.com/rakshittt/Biofocus/releases/download/v1.1.0/BioFocus_1.1.0_x64.dmg" className="block w-full py-3 px-4 rounded-xl bg-zinc-200 dark:bg-zinc-800 text-zinc-900 dark:text-white font-medium hover:bg-zinc-300 dark:hover:bg-zinc-700 transition-colors">
                                    Download for Intel
                                </a>
                            </div>
                        </div>

                        {/* Windows Card */}
                        <div className="bg-zinc-50 dark:bg-zinc-900 rounded-3xl p-8 border border-zinc-200 dark:border-zinc-800 hover:border-blue-500 transition-colors">
                            <div className="mb-6">
                                <svg className="w-16 h-16 mx-auto text-zinc-900 dark:text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M0 3.449L9.75 2.1v9.451H0V3.449zm10.949-1.606L24 0v11.023H10.949V1.843zm-10.949 9.91h9.75v9.451L0 20.551v-8.798zm10.949 0H24v11.023l-13.051-1.843V11.753z" /></svg>
                            </div>
                            <h2 className="text-2xl font-bold mb-2">Windows</h2>
                            <p className="text-zinc-500 mb-8">Windows 10 & 11 (64-bit)</p>

                            <div className="space-y-3">
                                <a href="https://github.com/rakshittt/Biofocus/releases/download/v1.1.0/BioFocus_1.1.0_x64-setup.exe" className="block w-full py-3 px-4 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-colors">
                                    Download for Windows
                                    <span className="block text-xs font-normal opacity-70">.exe Installer</span>
                                </a>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16 max-w-2xl mx-auto text-left">
                        <h3 className="text-lg font-bold mb-4">Installation Instructions</h3>
                        <div className="space-y-6">
                            <div>
                                <h4 className="font-medium mb-2 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-sm">1</span>
                                    macOS
                                </h4>
                                <p className="text-zinc-500 text-sm ml-8">
                                    Open the downloaded <code>.dmg</code> file and drag the BioFocus icon to your Applications folder. On first launch, you may need to approve permissions for notifications and location access.
                                </p>
                                <div className="mt-4 ml-8 p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                                    <p className="text-yellow-800 dark:text-yellow-200 text-xs font-semibold mb-1">
                                        "App is damaged" Error?
                                    </p>
                                    <p className="text-yellow-700 dark:text-yellow-300 text-xs mb-2">
                                        If macOS prevents opening the app, it's due to Apple's security check for non-App Store apps. Run this command in Terminal to fix it:
                                    </p>
                                    <code className="block bg-yellow-100 dark:bg-yellow-900/40 p-2 rounded text-xs font-mono text-yellow-900 dark:text-yellow-100 select-all">
                                        xattr -cr /Applications/BioFocus.app
                                    </code>
                                </div>
                            </div>
                            <div>
                                <h4 className="font-medium mb-2 flex items-center gap-2">
                                    <span className="w-6 h-6 rounded-full bg-zinc-200 dark:bg-zinc-800 flex items-center justify-center text-sm">2</span>
                                    Windows
                                </h4>
                                <p className="text-zinc-500 text-sm ml-8">
                                    Run the <code>.exe</code> installer. Windows SmartScreen may prompt you; click "More Info" and "Run Anyway" (as we are currently rolling out code signing certificates).
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </main>

            <LandingFooter />
        </div>
    );
}
