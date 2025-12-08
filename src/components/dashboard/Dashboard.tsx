import React, { useEffect, useState, useRef } from 'react';
import { useTheme } from '../../context/ThemeContext';
import { useAirQualityCalculator, RoomSize } from '../../hooks/useAirQualityCalculator';
import { fetchAQIByCoords } from '../../lib/openaq';
import { CitySearch } from './CitySearch';
import { CityResult, reverseGeocode } from '../../lib/geocoding';
import { isPermissionGranted, requestPermission, sendNotification } from '@tauri-apps/plugin-notification';
import { SetupRater } from './SetupRater';
import { Integrations } from './Integrations';
import { updateSlackStatus } from '../../lib/slack';
import { sendDiscordWebhook, sendTeamsWebhook } from '../../lib/webhooks';
import { HistoryView } from './HistoryView';
import { OnboardingTour } from '../onboarding/OnboardingTour';
import { saveDataPoint } from '../../lib/history';
import { invoke } from '@tauri-apps/api/core';
import { api } from '../../lib/api';

interface SavedLocation {
    id: number;
    name: string;
    lat: number;
    lon: number;
    display_name: string;
}

type Tab = "monitor" | "setup" | "pro" | "history";

interface DashboardProps {
    onProfileClick?: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onProfileClick }) => {
    const { theme, toggleTheme } = useTheme();
    const [activeTab, setActiveTab] = useState<Tab>("monitor");

    const [windowStatus, setWindowStatus] = useState<"OPEN" | "CLOSED">("CLOSED");
    const [roomSize, setRoomSize] = useState<RoomSize>(RoomSize.Medium);
    const [durationClosed, setDurationClosed] = useState(0); // minutes for CO2 calc
    const [minutesInCurrentState, setMinutesInCurrentState] = useState(0); // visual timer

    // Data State
    const [currentCity, setCurrentCity] = useState<CityResult>(() => {
        const saved = localStorage.getItem("flowstate_city");
        return saved ? JSON.parse(saved) : { name: "Mumbai", lat: 19.0760, lon: 72.8777, displayName: "Mumbai, India" };
    });
    const [savedLocations, setSavedLocations] = useState<SavedLocation[]>([]);

    const [outdoorAQI, setOutdoorAQI] = useState(50); // Default fallback
    const [stationDistance, setStationDistance] = useState<number | null>(null);

    const [loading, setLoading] = useState(false);
    const [showInfo, setShowInfo] = useState(false);
    const [isConnected] = useState(true); // Placeholder for connection status

    // Notification State
    const lastNotificationRef = useRef<number>(0);
    const lastWebhookRef = useRef<number>(0);
    const lastSlackUpdateRef = useRef<string>("NORMAL");
    const lastTrayStatusRef = useRef<"safe" | "hazard" | null>(null); // Track last webhook sent time

    // Request Notification Permission on Mount
    useEffect(() => {
        const initNotifications = async () => {
            let permissionGranted = await isPermissionGranted();
            if (!permissionGranted) {
                const permission = await requestPermission();
                permissionGranted = permission === 'granted';
            }
        };
        initNotifications();
        loadSavedLocations();
    }, []);

    const loadSavedLocations = async () => {
        try {
            const locs = await api.getLocations();
            setSavedLocations(locs);
        } catch (e) {
            console.error("Failed to load locations", e);
        }
    };

    const handleSaveLocation = async () => {
        try {
            await api.addLocation({
                name: currentCity.name,
                lat: currentCity.lat,
                lon: currentCity.lon,
                displayName: currentCity.displayName || currentCity.name
            });
            await loadSavedLocations();
            alert("Location saved!");
        } catch (e) {
            alert("Failed to save location");
        }
    };

    const handleDeleteLocation = async (id: number) => {
        if (!confirm("Delete this location?")) return;
        try {
            await api.deleteLocation(id);
            await loadSavedLocations();
        } catch (e) {
            alert("Failed to delete location");
        }
    };

    // Fetch AQI on city change
    useEffect(() => {
        const loadData = async () => {
            setLoading(true);
            const data = await fetchAQIByCoords(currentCity.lat, currentCity.lon);
            if (data) {
                setOutdoorAQI(data.aqi);
                setStationDistance(data.distance || null);

            } else {
                setOutdoorAQI(50);
                setStationDistance(null);

            }
            setLoading(false);
        };
        loadData();
        localStorage.setItem("flowstate_city", JSON.stringify(currentCity));
    }, [currentCity]);

    const { estimatedCO2, brainScore } = useAirQualityCalculator({
        outdoorAQI,
        windowStatus,
        roomSize,
        durationClosed,
    });

    // Active Timer & Data Recording Logic
    useEffect(() => {
        const timer = setInterval(() => {
            // 1. Timer Logic
            setMinutesInCurrentState(prev => prev + 1);

            if (windowStatus === "CLOSED") {
                setDurationClosed(prev => prev + 1);
            } else {
                setDurationClosed(0);
            }

            // 2. Record History (Every minute)
            saveDataPoint(estimatedCO2, brainScore);

        }, 60000); // Run every minute

        return () => clearInterval(timer);
    }, [windowStatus, estimatedCO2, brainScore]);

    // Notification & Integration Logic
    useEffect(() => {
        const checkThresholds = async () => {
            const now = Date.now();

            // 0. Update Tray Icon
            const newStatus = estimatedCO2 >= 1200 ? "hazard" : "safe";
            if (lastTrayStatusRef.current !== newStatus) {
                invoke("set_tray_icon", { status: newStatus });
                lastTrayStatusRef.current = newStatus;
            }

            // 1. System Notification (Every 30 mins)
            if (now - lastNotificationRef.current > 30 * 60 * 1000) {
                if (estimatedCO2 >= 1200) {
                    sendNotification({
                        title: 'BioFocus Alert: Brain Score Critical',
                        body: `Brain Score < 60%. CO2 is ${estimatedCO2}ppm. Open a window for 5 mins to restore focus.`,
                    });
                    lastNotificationRef.current = now;
                }
            }

            // 2. Webhooks (Discord/Teams) - Send once per "Hazard Event" (debounced 30 mins)
            if (now - lastWebhookRef.current > 30 * 60 * 1000) {
                if (estimatedCO2 >= 1200) {
                    const message = `**BioFocus Alert:** 🧠 Brain Score Critical (<60%)\n**Status:** ⛔ High CO2 (${estimatedCO2}ppm)\n**Action:** Ventilating for 5 minutes to restore cognitive function.`;

                    // Discord
                    if (localStorage.getItem("flowstate_discord_enabled") === "true") {
                        const url = localStorage.getItem("flowstate_discord_url");
                        if (url) sendDiscordWebhook(url, message);
                    }

                    // Teams
                    if (localStorage.getItem("flowstate_teams_enabled") === "true") {
                        const url = localStorage.getItem("flowstate_teams_url");
                        if (url) sendTeamsWebhook(url, message);
                    }

                    lastWebhookRef.current = now;
                }
            }

            // 3. Slack Integration (State Change Only)
            const slackEnabled = localStorage.getItem("flowstate_slack_enabled") === "true";
            const slackToken = localStorage.getItem("flowstate_slack_token");

            if (slackEnabled && slackToken) {
                if (estimatedCO2 >= 1200 && lastSlackUpdateRef.current !== "HAZARD") {
                    await updateSlackStatus(slackToken, {
                        status_text: `🧠 Brain Score Low (${estimatedCO2}ppm) - Ventilating`,
                        status_emoji: ":warning:",
                        status_expiration: Date.now() / 1000 + (5 * 60) // Expire in 5 mins
                    });
                    lastSlackUpdateRef.current = "HAZARD";
                } else if (estimatedCO2 < 800 && lastSlackUpdateRef.current === "HAZARD") {
                    await updateSlackStatus(slackToken, {
                        status_text: "",
                        status_emoji: "",
                        status_expiration: 0
                    });
                    lastSlackUpdateRef.current = "NORMAL";
                }
            }
        };
        checkThresholds();
    }, [estimatedCO2]);



    // Onboarding / Effective Use Statements
    const TIPS = [
        "💡 Pro Tip: Set your 'Room Size' accurately. Small rooms accumulate CO2 3x faster than large ones.",
        "💡 Pro Tip: Connect Slack in the 'PRO SHIELD' tab to auto-update your status when you need a break.",
        "💡 Insight: Your 'Peak Hour' in the History tab shows when you are naturally most productive.",
        "💡 Action: Use the 📍 button to get air quality data specific to your street, not just your city.",
        "💡 Fact: Keeping CO2 below 800ppm can improve cognitive scores by up to 60%.",
        "💡 Habit: Open your windows for just 5 minutes every hour to reset your 'Brain Score' to 100%."
    ];
    const [currentTip, setCurrentTip] = useState(TIPS[0]);

    useEffect(() => {
        // Rotate tips every 10 seconds
        const interval = setInterval(() => {
            setCurrentTip(prev => {
                const idx = TIPS.indexOf(prev);
                return TIPS[(idx + 1) % TIPS.length];
            });
        }, 10000);
        return () => clearInterval(interval);
    }, []);

    // Cyberpunk Color Logic
    const getScoreColor = (score: number) => {
        if (score > 80) return "text-green-500 dark:text-green-400 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]";
        if (score > 50) return "text-yellow-500 dark:text-yellow-400 drop-shadow-[0_0_5px_rgba(250,204,21,0.8)]";
        return "text-red-500 dark:text-red-500 drop-shadow-[0_0_5px_rgba(239,68,68,0.8)]";
    };

    const handleCitySelect = (city: CityResult) => {
        setCurrentCity(city);
    };

    const handleUseCurrentLocation = () => {
        setLoading(true);
        if ("geolocation" in navigator) {
            navigator.geolocation.getCurrentPosition(async (position) => {
                const { latitude, longitude } = position.coords;
                const name = await reverseGeocode(latitude, longitude);
                setCurrentCity({
                    name: name || "Current Location",
                    lat: latitude,
                    lon: longitude,
                    country: "Detected",
                    displayName: "Detected via GPS"
                });
                setLoading(false);
            }, (error) => {
                console.error("Geolocation error:", error);
                setLoading(false);
                alert("Could not detect location. Please allow permissions.");
            });
        } else {
            alert("Geolocation not supported");
            setLoading(false);
        }
    };

    return (
        <div className="h-screen bg-gray-50 dark:bg-zinc-950 text-gray-900 dark:text-white font-mono flex flex-col overflow-hidden transition-colors duration-300">
            <OnboardingTour />
            {/* Header */}
            <header className="h-14 border-b border-gray-200 dark:border-zinc-800 flex items-center justify-between px-4 shrink-0 bg-white dark:bg-zinc-950/50 backdrop-blur-sm">
                <div className="flex items-center gap-2">
                    <div className={`w-3 h-3 rounded-full ${isConnected ? "bg-green-500 shadow-[0_0_10px_#22c55e]" : "bg-red-500 shadow-[0_0_10px_#ef4444]"}`} />
                    <h1 className="font-bold text-lg tracking-wider">
                        <span className="text-green-600 dark:text-green-500">BIO</span>
                        <span className="text-gray-900 dark:text-white">FOCUS</span>
                    </h1>
                </div>

                <div className="flex items-center gap-3">
                    {/* Theme Toggle */}
                    <button
                        onClick={toggleTheme}
                        className="p-2 rounded hover:bg-gray-200 dark:hover:bg-zinc-800 transition-colors"
                        title={theme === 'dark' ? "Switch to Light Mode" : "Switch to Dark Mode"}
                    >
                        {theme === 'dark' ? "☀️" : "🌙"}
                    </button>

                    <CitySearch
                        onSelect={handleCitySelect}
                        currentCity={currentCity.name}
                    />

                    <button
                        onClick={handleUseCurrentLocation}
                        className="p-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-green-600 dark:text-green-400 rounded transition-colors"
                        title="Use Current Location"
                    >
                        📍
                    </button>

                    <div className="relative group">
                        <button
                            onClick={onProfileClick}
                            className="p-2 bg-gray-100 dark:bg-zinc-800 hover:bg-gray-200 dark:hover:bg-zinc-700 text-gray-600 dark:text-zinc-400 rounded transition-colors"
                            title="User Profile"
                        >
                            👤
                        </button>
                        <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-zinc-900 border border-gray-200 dark:border-zinc-800 rounded shadow-lg hidden group-hover:block z-50">
                            <button
                                onClick={handleSaveLocation}
                                className="w-full text-left px-4 py-2 text-xs hover:bg-gray-100 dark:hover:bg-zinc-800 text-green-600 dark:text-green-500 font-bold border-b border-gray-100 dark:border-zinc-800"
                            >
                                + Save Current City
                            </button>
                            {savedLocations.map(loc => (
                                <div key={loc.id} className="flex items-center justify-between px-4 py-2 hover:bg-gray-50 dark:hover:bg-zinc-800">
                                    <button
                                        onClick={() => setCurrentCity({ name: loc.name, lat: loc.lat, lon: loc.lon, displayName: loc.display_name, country: "Saved Location" })}
                                        className="text-xs text-gray-700 dark:text-zinc-300 truncate flex-1 text-left"
                                    >
                                        {loc.name}
                                    </button>
                                    <button
                                        onClick={(e) => { e.stopPropagation(); handleDeleteLocation(loc.id); }}
                                        className="text-xs text-red-500 hover:text-red-700 ml-2"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                            {savedLocations.length === 0 && (
                                <div className="px-4 py-2 text-[10px] text-gray-400 dark:text-zinc-600 italic text-center">
                                    No saved places
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </header>

            {/* Tabs */}
            <div className="flex border-b border-gray-200 dark:border-zinc-800 px-4 gap-6 shrink-0 bg-gray-50 dark:bg-zinc-950">
                {(["monitor", "setup", "pro", "history"] as Tab[]).map(tab => (
                    <button
                        key={tab}
                        onClick={() => setActiveTab(tab)}
                        className={`py-3 text-xs font-bold tracking-widest uppercase border-b-2 transition-all ${activeTab === tab
                            ? "border-green-500 text-green-600 dark:text-green-400"
                            : "border-transparent text-gray-500 dark:text-zinc-500 hover:text-gray-700 dark:hover:text-zinc-300"
                            }`}
                    >
                        {tab === "setup" ? "AI Setup Audit" : tab === "pro" ? "Pro Shield" : tab === "monitor" ? "Live Monitor" : "History"}
                    </button>
                ))}
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-4">
                {activeTab === "setup" ? (
                    <SetupRater />
                ) : activeTab === "pro" ? (
                    <Integrations />
                ) : activeTab === "history" ? (
                    <HistoryView />
                ) : (
                    <>
                        {/* Main Monitor */}
                        <div className="flex-1 grid grid-cols-2 gap-4 min-h-0">
                            {/* Brain Score Card */}
                            <div className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-lg p-6 flex flex-col items-center justify-center relative overflow-hidden shadow-sm dark:shadow-none">
                                <div className={`absolute inset-0 opacity-10 ${getScoreColor(brainScore).replace('text-', 'bg-')}`} />
                                <div className="text-xs text-gray-500 dark:text-zinc-500 uppercase tracking-widest mb-2">Current Brain Score</div>
                                <div className={`text-6xl font-bold ${getScoreColor(brainScore)} drop-shadow-lg`}>
                                    {brainScore}%
                                </div>
                                <div className="mt-4 text-sm text-gray-400 dark:text-zinc-400 text-center max-w-[200px]">
                                    {brainScore > 80 ? "Optimal Flow State" : brainScore > 50 ? "Cognitive Decline" : "Brain Fog Risk"}
                                </div>
                            </div>

                            {/* Metrics Grid */}
                            <div className="grid grid-rows-2 gap-4">
                                {/* CO2 Card */}
                                <div className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-lg p-4 flex flex-col justify-between shadow-sm dark:shadow-none">
                                    <div className="flex justify-between items-start">
                                        <span className="text-xs text-gray-500 dark:text-zinc-500 uppercase">Indoor CO2 (Est)</span>
                                        <span className="text-xs text-gray-500 dark:text-zinc-500">{windowStatus}</span>
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {estimatedCO2} <span className="text-sm text-gray-500 dark:text-zinc-500 font-normal">ppm</span>
                                    </div>
                                    <div className="w-full bg-gray-200 dark:bg-zinc-800 h-1 rounded-full mt-2 overflow-hidden">
                                        <div
                                            className={`h-full transition-all duration-1000 ${estimatedCO2 < 800 ? "bg-green-500" : estimatedCO2 < 1200 ? "bg-yellow-500" : "bg-red-500"}`}
                                            style={{ width: `${Math.min((estimatedCO2 / 2000) * 100, 100)}%` }}
                                        />
                                    </div>
                                </div>

                                {/* AQI Card */}
                                <div className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-lg p-4 flex flex-col justify-between shadow-sm dark:shadow-none">
                                    <div className="flex justify-between items-start">
                                        <span className="text-xs text-gray-500 dark:text-zinc-500 uppercase">Outdoor AQI (PM2.5)</span>
                                        <span className="text-[10px] text-gray-400 dark:text-zinc-600 truncate max-w-[100px]" title={currentCity.name}>
                                            {currentCity.name}
                                        </span>
                                    </div>
                                    <div className="text-3xl font-bold text-gray-900 dark:text-white">
                                        {loading ? "..." : outdoorAQI} <span className="text-sm text-gray-500 dark:text-zinc-500 font-normal">µg/m³</span>
                                    </div>
                                    {loading && <div className="text-[10px] text-yellow-500 animate-pulse">Updating...</div>}
                                    {stationDistance !== null && (
                                        <div className={`text-[10px] ${stationDistance > 5 ? 'text-yellow-600 dark:text-yellow-500' : 'text-gray-500 dark:text-zinc-500'}`}>
                                            Station: {stationDistance.toFixed(1)}km away {stationDistance > 5 && "⚠️"}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Controls */}
                        <div className="space-y-4 mt-4">
                            {/* Session Status Bar */}
                            <div className={`text-center py-2 rounded border ${windowStatus === "OPEN" ? "bg-green-100 dark:bg-green-900/20 border-green-200 dark:border-green-900/50 text-green-700 dark:text-green-400" : "bg-red-100 dark:bg-red-900/20 border-red-200 dark:border-red-900/50 text-red-700 dark:text-red-400"}`}>
                                <div className="text-[10px] uppercase tracking-widest opacity-70 mb-1">Current State</div>
                                <div className="font-bold text-lg">
                                    {windowStatus === "OPEN" ? "FRESH AIR FLOWING" : "ACCUMULATING CO2"}
                                    <span className="mx-2 opacity-50">|</span>
                                    <span>{Math.floor(minutesInCurrentState / 60)}h {minutesInCurrentState % 60}m</span>
                                </div>
                            </div>

                            <div className="flex gap-2">
                                <button
                                    onClick={() => {
                                        setWindowStatus("OPEN");
                                        setMinutesInCurrentState(0);
                                    }}
                                    className={`flex-1 py-3 px-4 rounded border transition-all duration-200 ${windowStatus === "OPEN"
                                        ? "bg-green-500/10 border-green-500 text-green-600 dark:text-green-400 shadow-[0_0_10px_rgba(34,197,94,0.2)]"
                                        : "bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-zinc-500 hover:border-gray-300 dark:hover:border-zinc-700"
                                        }`}
                                >
                                    WINDOW OPEN
                                </button>
                                <button
                                    onClick={() => {
                                        setWindowStatus("CLOSED");
                                        setMinutesInCurrentState(0);
                                    }}
                                    className={`flex-1 py-3 px-4 rounded border transition-all duration-200 ${windowStatus === "CLOSED"
                                        ? "bg-red-500/10 border-red-500 text-red-600 dark:text-red-400 shadow-[0_0_10px_rgba(239,68,68,0.2)]"
                                        : "bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-zinc-500 hover:border-gray-300 dark:hover:border-zinc-700"
                                        }`}
                                >
                                    WINDOW CLOSED
                                </button>
                            </div>

                            <div className="grid grid-cols-3 gap-2">
                                {(Object.values(RoomSize) as RoomSize[]).map((size) => (
                                    <button
                                        key={size}
                                        onClick={() => setRoomSize(size)}
                                        className={`py-2 text-xs rounded border transition-all ${roomSize === size
                                            ? "bg-white dark:bg-zinc-800 border-green-500 text-green-600 dark:text-green-400"
                                            : "bg-white dark:bg-zinc-900 border-gray-200 dark:border-zinc-800 text-gray-500 dark:text-zinc-500 hover:border-gray-300 dark:hover:border-zinc-700"
                                            }`}
                                    >
                                        {size} ROOM
                                    </button>
                                ))}
                            </div>

                            <button
                                onClick={() => setShowInfo(!showInfo)}
                                className="text-[10px] text-gray-500 dark:text-zinc-500 hover:text-green-600 dark:hover:text-green-400 flex items-center gap-1 mt-2 w-full justify-center uppercase tracking-widest"
                            >
                                <span>💡 Guide & Best Practices</span>
                            </button>

                            {showInfo && (
                                <div className="bg-white/90 dark:bg-zinc-900/80 border border-green-500/20 p-4 rounded text-xs text-gray-600 dark:text-zinc-400 space-y-3 animate-in fade-in slide-in-from-top-2 text-left shadow-lg dark:shadow-none backdrop-blur-sm">
                                    <div>
                                        <strong className="text-green-600 dark:text-green-400 block mb-1">How it works:</strong>
                                        <p>We estimate CO2 based on your room size and window status. Keep windows closed to track accumulation, open them to reset.</p>
                                    </div>

                                    <div>
                                        <strong className="text-green-600 dark:text-green-400 block mb-1">Pro Tips:</strong>
                                        <ul className="list-disc pl-4 space-y-1 text-gray-500 dark:text-zinc-500">
                                            <li><strong className="text-gray-700 dark:text-zinc-300">Accuracy:</strong> Small rooms fill 3x faster. Set size correctly.</li>
                                            <li><strong className="text-gray-700 dark:text-zinc-300">The 800ppm Rule:</strong> Keep CO2 low to boost brain power by 60%.</li>
                                            <li><strong className="text-gray-700 dark:text-zinc-300">Micro-Ventilation:</strong> Open windows for 5 mins/hr to reset.</li>
                                            <li><strong className="text-gray-700 dark:text-zinc-300">Pro Shield:</strong> Use Slack/Teams integrations to enforce breaks.</li>
                                        </ul>
                                    </div>
                                </div>
                            )}

                            {/* Flow Tip */}
                            <div className="mt-6 bg-white/50 dark:bg-zinc-900/30 border border-gray-200 dark:border-zinc-800 p-3 rounded text-xs text-gray-500 dark:text-zinc-500 italic text-center animate-in fade-in duration-500">
                                {currentTip}
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};
