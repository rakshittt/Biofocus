import React, { useState, useEffect } from 'react';

interface Step {
    title: string;
    content: string;
    icon: string;
}

const STEPS: Step[] = [
    {
        title: "Welcome to BioFocus",
        content: "Your personal command center for air quality, productivity, and health. Let's get you set up for peak performance.",
        icon: "👋"
    },
    {
        title: "The Brain Score",
        content: "This is your real-time cognitive fuel gauge. It drops when CO2 rises. Keep it above 80% for optimal focus.",
        icon: "🧠"
    },
    {
        title: "Ventilation Cycle",
        content: "When CO2 hits 1000ppm, we'll alert you. Open a window for just 5 minutes to reset your score. Use the 'Window Open/Closed' buttons to track this.",
        icon: "🪟"
    },
    {
        title: "Pro Shield",
        content: "Connect Slack or Teams in the 'Pro Shield' tab. We'll automatically update your status when you need to step away for air.",
        icon: "🛡️"
    },
    {
        title: "Saved Locations",
        content: "Track air quality in your favorite places. Use the ❤️ button to save your current city for quick access.",
        icon: "📍"
    }
];

export const OnboardingTour: React.FC = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [currentStep, setCurrentStep] = useState(0);

    useEffect(() => {
        const hasSeenTour = localStorage.getItem("biofocus_tour_completed");
        if (!hasSeenTour) {
            setIsOpen(true);
        }
    }, []);

    const handleNext = () => {
        if (currentStep < STEPS.length - 1) {
            setCurrentStep(prev => prev + 1);
        } else {
            handleComplete();
        }
    };

    const handleComplete = () => {
        localStorage.setItem("biofocus_tour_completed", "true");
        setIsOpen(false);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
            <div className="bg-white dark:bg-zinc-900 rounded-xl shadow-2xl max-w-md w-full overflow-hidden border border-gray-200 dark:border-zinc-800 animate-in fade-in zoom-in duration-300">
                {/* Progress Bar */}
                <div className="h-1 bg-gray-100 dark:bg-zinc-800 w-full">
                    <div
                        className="h-full bg-green-500 transition-all duration-300"
                        style={{ width: `${((currentStep + 1) / STEPS.length) * 100}%` }}
                    />
                </div>

                <div className="p-8 text-center">
                    <div className="text-6xl mb-6 animate-bounce-subtle">
                        {STEPS[currentStep].icon}
                    </div>

                    <h2 className="text-2xl font-bold mb-4 text-gray-900 dark:text-white">
                        {STEPS[currentStep].title}
                    </h2>

                    <p className="text-gray-600 dark:text-zinc-400 mb-8 leading-relaxed">
                        {STEPS[currentStep].content}
                    </p>

                    <div className="flex gap-3">
                        {currentStep > 0 && (
                            <button
                                onClick={() => setCurrentStep(prev => prev - 1)}
                                className="flex-1 py-3 px-4 rounded-lg border border-gray-200 dark:border-zinc-700 text-gray-600 dark:text-zinc-400 hover:bg-gray-50 dark:hover:bg-zinc-800 transition-colors font-medium"
                            >
                                Back
                            </button>
                        )}
                        <button
                            onClick={handleNext}
                            className="flex-1 py-3 px-4 rounded-lg bg-green-600 hover:bg-green-700 text-white font-bold shadow-lg shadow-green-500/20 transition-all hover:scale-[1.02]"
                        >
                            {currentStep === STEPS.length - 1 ? "Get Started 🚀" : "Next"}
                        </button>
                    </div>

                    <button
                        onClick={handleComplete}
                        className="mt-6 text-xs text-gray-400 dark:text-zinc-600 hover:text-gray-600 dark:hover:text-zinc-400"
                    >
                        Skip Tour
                    </button>
                </div>
            </div>
        </div>
    );
};
