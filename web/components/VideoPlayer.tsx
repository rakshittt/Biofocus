"use client";

import { useState, useEffect } from 'react';
import Image from 'next/image';

const SCENES = [
    {
        src: "/assets/video_scene_1_problem_1765193877702.png",
        caption: "Feeling the afternoon slump? It might not be you. It might be your air.",
        duration: 4000
    },
    {
        src: "/assets/app_dashboard_demo_1765193507089.png",
        caption: "BioFocus monitors your environment in real-time.",
        duration: 3000
    },
    {
        src: "/assets/video_scene_3_action_1765193893603.png",
        caption: "Get smart alerts when CO2 levels spike. Ventilate to reset.",
        duration: 3500
    },
    {
        src: "/assets/video_scene_4_result_1765193910136.png",
        caption: "Reclaim your focus. Master your environment.",
        duration: 4000
    }
];

export function VideoPlayer() {
    const [currentScene, setCurrentScene] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let interval: NodeJS.Timeout;
        let progressInterval: NodeJS.Timeout;

        if (isPlaying) {
            const sceneDuration = SCENES[currentScene].duration;
            const startTime = Date.now();

            // Progress bar animation
            progressInterval = setInterval(() => {
                const elapsed = Date.now() - startTime;
                const p = Math.min((elapsed / sceneDuration) * 100, 100);
                setProgress(p);
            }, 50);

            // Scene switching
            interval = setTimeout(() => {
                if (currentScene < SCENES.length - 1) {
                    setCurrentScene(prev => prev + 1);
                    setProgress(0);
                } else {
                    setIsPlaying(false); // Stop at end
                    setCurrentScene(0);
                    setProgress(0);
                }
            }, sceneDuration);
        }

        return () => {
            clearTimeout(interval);
            clearInterval(progressInterval);
        };
    }, [isPlaying, currentScene]);

    const togglePlay = () => {
        if (!isPlaying && currentScene === SCENES.length - 1) {
            setCurrentScene(0);
        }
        setIsPlaying(!isPlaying);
    };

    return (
        <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-zinc-800 bg-black aspect-video group cursor-pointer" onClick={togglePlay}>
            {/* Main Image */}
            <div className="absolute inset-0 transition-opacity duration-1000">
                <Image
                    src={SCENES[currentScene].src}
                    alt="Video Scene"
                    fill
                    className="object-cover"
                />
            </div>

            {/* Overlay Gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-black/30" />

            {/* Controls & Captions */}
            <div className="absolute inset-0 flex flex-col justify-between p-8">
                {/* Play/Pause Overlay */}
                <div className={`absolute inset-0 flex items-center justify-center transition-opacity duration-300 ${isPlaying ? 'opacity-0 group-hover:opacity-100' : 'opacity-100'}`}>
                    <div className="w-20 h-20 rounded-full bg-white/10 backdrop-blur-md border border-white/20 flex items-center justify-center hover:scale-110 transition-transform">
                        {isPlaying ? (
                            <svg className="w-8 h-8 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" /></svg>
                        ) : (
                            <svg className="w-8 h-8 text-white ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>
                        )}
                    </div>
                </div>

                {/* Top Bar */}
                <div className="flex justify-between items-center">
                    <div className="text-xs font-bold tracking-widest uppercase text-green-500">BioFocus Story</div>
                    <div className="px-2 py-1 rounded bg-black/50 text-xs text-white/70 backdrop-blur-sm">
                        00:0{currentScene + 1} / 00:04
                    </div>
                </div>

                {/* Bottom Bar: Caption & Progress */}
                <div className="space-y-4">
                    <p className="text-xl md:text-2xl font-medium text-white leading-relaxed animate-in fade-in slide-in-from-bottom-2 duration-500 key={currentScene}">
                        {SCENES[currentScene].caption}
                    </p>

                    {/* Progress Bars */}
                    <div className="flex gap-2 h-1">
                        {SCENES.map((_, idx) => (
                            <div key={idx} className="flex-1 bg-white/20 rounded-full overflow-hidden">
                                <div
                                    className={`h-full bg-green-500 transition-all duration-100 ease-linear`}
                                    style={{
                                        width: idx < currentScene ? '100%' :
                                            idx === currentScene ? `${progress}%` : '0%'
                                    }}
                                />
                            </div>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
