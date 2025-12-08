"use client";

import { LandingNav } from "../../components/LandingNav";
import dynamic from "next/dynamic";
import { Loader2 } from "lucide-react";

// Dynamically import the map to avoid SSR issues with Leaflet
const AQIMap = dynamic(() => import("../../components/AQIMap"), {
    ssr: false,
    loading: () => (
        <div className="flex items-center justify-center h-full w-full bg-black text-zinc-500">
            <Loader2 className="w-8 h-8 animate-spin" />
            <span className="ml-2">Loading Map Data...</span>
        </div>
    ),
});

export default function MapPage() {
    return (
        <div className="h-screen flex flex-col bg-black text-white">
            <LandingNav />

            <main className="flex-grow pt-16 relative">
                <AQIMap />

                {/* Legend Overlay */}
                <div className="absolute bottom-8 left-8 bg-black/80 backdrop-blur-md p-4 rounded-xl border border-zinc-800 z-[1000] max-w-xs">
                    <h3 className="font-bold mb-3 text-sm">Live Air Quality Index</h3>
                    <div className="space-y-2 text-xs">
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-green-500 border border-white/20"></div>
                            <span>Good (0-50)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-yellow-500 border border-white/20"></div>
                            <span>Moderate (51-100)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-orange-500 border border-white/20"></div>
                            <span>Unhealthy for Sensitive (101-150)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-red-500 border border-white/20"></div>
                            <span>Unhealthy (151-200)</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-3 h-3 rounded-full bg-purple-500 border border-white/20"></div>
                            <span>Very Unhealthy (200+)</span>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    );
}
