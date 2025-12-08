import React, { useState } from 'react';

interface AnalysisResult {
    score: string;
    summary: string;
    recommendations: {
        product: string;
        reason: string;
        link: string;
    }[];
}

export const SetupRater: React.FC = () => {
    const [analyzing, setAnalyzing] = useState(false);
    const [result, setResult] = useState<AnalysisResult | null>(null);
    const [image, setImage] = useState<string | null>(null);

    const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setImage(reader.result as string);
                setResult(null); // Reset previous result
            };
            reader.readAsDataURL(file);
        }
    };

    const analyzeSetup = () => {
        setAnalyzing(true);
        // Mocking OpenAI Vision API delay
        setTimeout(() => {
            setAnalyzing(false);
            setResult({
                score: "B-",
                summary: "Your setup has good natural light, but the room volume (est. 1200 cu.ft) is too large for passive ventilation alone. CO2 will accumulate rapidly.",
                recommendations: [
                    {
                        product: "Coway Airmega 150",
                        reason: "Essential for your room size to cycle air 4x/hour.",
                        link: "https://www.amazon.com/s?k=coway+airmega+150"
                    },
                    {
                        product: "Aranet4 Home",
                        reason: "You need accurate real-time CO2 monitoring, not just estimates.",
                        link: "https://www.amazon.com/s?k=aranet4+home"
                    }
                ]
            });
        }, 2500);
    };

    return (
        <div className="h-full flex flex-col">
            <div className="mb-4">
                <h2 className="text-lg font-bold text-green-600 dark:text-green-400 uppercase tracking-wider">AI Workspace Audit</h2>
                <p className="text-xs text-gray-500 dark:text-zinc-500">Upload a photo of your desk for analysis.</p>

                <details className="text-xs text-gray-500 dark:text-zinc-500 bg-gray-100 dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded p-2 cursor-pointer">
                    <summary className="hover:text-gray-900 dark:hover:text-zinc-300 font-bold">Why optimize your setup?</summary>
                    <div className="mt-2 space-y-2 pl-2 border-l-2 border-green-500/20">
                        <p><strong className="text-gray-700 dark:text-zinc-400">1. Visual Clutter:</strong> Reduces focus and increases cognitive load.</p>
                        <p><strong className="text-gray-700 dark:text-zinc-400">2. Natural Light:</strong> Regulates circadian rhythm and boosts energy.</p>
                        <p><strong className="text-gray-700 dark:text-zinc-400">3. Biophilia:</strong> Plants reduce stress and improve air quality.</p>
                        <p><strong className="text-gray-700 dark:text-zinc-400">4. Ergonomics:</strong> Prevents physical fatigue during deep work.</p>
                    </div>
                </details>
            </div>

            {!image ? (
                <div className="flex-1 border-2 border-dashed border-zinc-800 rounded-lg flex items-center justify-center hover:border-green-500/50 transition-colors cursor-pointer relative group">
                    <input
                        type="file"
                        accept="image/*"
                        onChange={handleImageUpload}
                        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    />
                    <div className="text-center p-6">
                        <div className="text-4xl mb-2 group-hover:scale-110 transition-transform">📸</div>
                        <div className="text-sm text-zinc-400 font-bold">DROP WORKSPACE PHOTO</div>
                        <div className="text-xs text-zinc-600 mt-1">Supports JPG, PNG</div>
                    </div>
                </div>
            ) : (
                <div className="flex-1 flex flex-col gap-4 overflow-y-auto">
                    <div className="relative h-48 rounded-lg overflow-hidden border border-zinc-700 shrink-0">
                        <img src={image} alt="Workspace" className="w-full h-full object-cover" />
                        <button
                            onClick={() => setImage(null)}
                            className="absolute top-2 right-2 bg-black/50 text-white p-1 rounded hover:bg-red-500/80 transition-colors text-xs"
                        >
                            REMOVE
                        </button>
                    </div>

                    {!result ? (
                        <button
                            onClick={analyzeSetup}
                            disabled={analyzing}
                            className={`w-full py-3 rounded font-bold tracking-wider transition-all ${analyzing
                                ? "bg-zinc-800 text-zinc-500 cursor-wait"
                                : "bg-green-600 hover:bg-green-500 text-black shadow-[0_0_15px_rgba(34,197,94,0.4)]"
                                }`}
                        >
                            {analyzing ? "ANALYZING PIXELS..." : "RUN AI DIAGNOSTIC"}
                        </button>
                    ) : (
                        <div className="bg-zinc-900/80 border border-green-500/30 rounded-lg p-4 animate-in fade-in slide-in-from-bottom-4">
                            <div className="flex justify-between items-start mb-4 border-b border-zinc-800 pb-2">
                                <div>
                                    <div className="text-xs text-zinc-500 uppercase">Audit Score</div>
                                    <div className="text-3xl font-bold text-yellow-400">{result.score}</div>
                                </div>
                                <div className="text-right max-w-[70%]">
                                    <div className="text-xs text-zinc-400 leading-relaxed">{result.summary}</div>
                                </div>
                            </div>

                            <div className="space-y-3">
                                <div className="text-xs text-zinc-500 uppercase font-bold">Recommended Upgrades</div>
                                {result.recommendations.map((rec, i) => (
                                    <a
                                        key={i}
                                        href={rec.link}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="block bg-black/40 border border-zinc-800 p-3 rounded hover:border-green-500/50 transition-colors group"
                                    >
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-green-400 font-bold text-sm group-hover:underline">{rec.product}</span>
                                            <span className="text-[10px] bg-green-900/30 text-green-300 px-1.5 py-0.5 rounded border border-green-900">BUY</span>
                                        </div>
                                        <div className="text-xs text-zinc-500">{rec.reason}</div>
                                    </a>
                                ))}
                            </div>
                        </div>
                    )}
                </div>
            )}
            {/* Pro Tip Footer */}
            <div className="mt-6 text-center">
                <p className="text-[10px] text-zinc-500 italic">
                    💡 <strong className="text-zinc-400">Pro Tip:</strong> Natural light and plants can boost cognitive performance by up to 15%.
                </p>
            </div>
        </div>
    );
};
