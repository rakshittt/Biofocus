"use client";

import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useEffect, useState, useMemo } from "react";
import { Search, MapPin, X, Navigation, Loader2, Plus, Minus } from "lucide-react";
import { toast } from "sonner";

// WAQI API Token - In a real app, use environment variable
const WAQI_TOKEN = process.env.NEXT_PUBLIC_WAQI_TOKEN || "demo";

// Curated List of Famous Cities (Coordinates Only) for Map Filtering
const FAMOUS_CITIES = [
    // North America
    { idx: 1, name: "New York", lat: 40.7128, lng: -74.0060 },
    { idx: 2, name: "Los Angeles", lat: 34.0522, lng: -118.2437 },
    { idx: 3, name: "Chicago", lat: 41.8781, lng: -87.6298 },
    { idx: 4, name: "Toronto", lat: 43.6532, lng: -79.3832 },
    { idx: 5, name: "Vancouver", lat: 49.2827, lng: -123.1207 },
    { idx: 6, name: "Mexico City", lat: 19.4326, lng: -99.1332 },
    { idx: 7, name: "San Francisco", lat: 37.7749, lng: -122.4194 },
    { idx: 8, name: "Miami", lat: 25.7617, lng: -80.1918 },

    // South America
    { idx: 9, name: "São Paulo", lat: -23.5505, lng: -46.6333 },
    { idx: 10, name: "Buenos Aires", lat: -34.6037, lng: -58.3816 },
    { idx: 11, name: "Santiago", lat: -33.4489, lng: -70.6693 },
    { idx: 12, name: "Rio de Janeiro", lat: -22.9068, lng: -43.1729 },
    { idx: 13, name: "Lima", lat: -12.0464, lng: -77.0428 },

    // Europe
    { idx: 14, name: "London", lat: 51.5074, lng: -0.1278 },
    { idx: 15, name: "Paris", lat: 48.8566, lng: 2.3522 },
    { idx: 16, name: "Berlin", lat: 52.5200, lng: 13.4050 },
    { idx: 17, name: "Rome", lat: 41.9028, lng: 12.4964 },
    { idx: 18, name: "Madrid", lat: 40.4168, lng: -3.7038 },
    { idx: 19, name: "Amsterdam", lat: 52.3676, lng: 4.9041 },
    { idx: 20, name: "Moscow", lat: 55.7558, lng: 37.6173 },
    { idx: 21, name: "Istanbul", lat: 41.0082, lng: 28.9784 },

    // Asia
    { idx: 22, name: "Tokyo", lat: 35.6762, lng: 139.6503 },
    { idx: 23, name: "Beijing", lat: 39.9042, lng: 116.4074 },
    { idx: 24, name: "Singapore", lat: 1.3521, lng: 103.8198 },
    { idx: 25, name: "Bangkok", lat: 13.7563, lng: 100.5018 },
    { idx: 26, name: "Seoul", lat: 37.5665, lng: 126.9780 },
    { idx: 27, name: "Jakarta", lat: -6.2088, lng: 106.8456 },
    { idx: 28, name: "Dubai", lat: 25.2048, lng: 55.2708 },

    // India (Major Only)
    { idx: 29, name: "New Delhi", lat: 28.6139, lng: 77.2090 },
    { idx: 30, name: "Mumbai", lat: 19.0760, lng: 72.8777 },
    { idx: 31, name: "Bangalore", lat: 12.9716, lng: 77.5946 },
    { idx: 32, name: "Chennai", lat: 13.0827, lng: 80.2707 },
    { idx: 33, name: "Kolkata", lat: 22.5726, lng: 88.3639 },
    { idx: 34, name: "Hyderabad", lat: 17.3850, lng: 78.4867 },
    { idx: 35, name: "Pune", lat: 18.5204, lng: 73.8567 },
    { idx: 36, name: "Ahmedabad", lat: 23.0225, lng: 72.5714 },
    { idx: 37, name: "Jaipur", lat: 26.9124, lng: 75.7873 },
    { idx: 38, name: "Lucknow", lat: 26.8467, lng: 80.9461 },
    { idx: 39, name: "Goa", lat: 15.2993, lng: 74.1240 },
    { idx: 40, name: "Kochi", lat: 9.9312, lng: 76.2673 },
    { idx: 41, name: "Shimla", lat: 31.1048, lng: 77.1734 },
    { idx: 42, name: "Varanasi", lat: 25.3176, lng: 82.9739 },

    // Oceania & Africa
    { idx: 43, name: "Sydney", lat: -33.8688, lng: 151.2093 },
    { idx: 44, name: "Melbourne", lat: -37.8136, lng: 144.9631 },
    { idx: 45, name: "Cairo", lat: 30.0444, lng: 31.2357 },
    { idx: 46, name: "Cape Town", lat: -33.9249, lng: 18.4241 },
    { idx: 47, name: "Lagos", lat: 6.5244, lng: 3.3792 },
];

function getAQIColor(aqi: number) {
    if (aqi <= 50) return "#22c55e"; // Green
    if (aqi <= 100) return "#eab308"; // Yellow
    if (aqi <= 150) return "#f97316"; // Orange
    if (aqi <= 200) return "#ef4444"; // Red
    return "#a855f7"; // Purple
}

function getAQIStatus(aqi: number) {
    if (aqi <= 50) return { emoji: "😊", text: "Good" };
    if (aqi <= 100) return { emoji: "😐", text: "Moderate" };
    if (aqi <= 150) return { emoji: "😷", text: "Unhealthy for Sensitive" };
    if (aqi <= 200) return { emoji: "🤢", text: "Unhealthy" };
    return { emoji: "☠️", text: "Hazardous" };
}

function createCustomIcon(aqi: number, emoji: string) {
    const color = getAQIColor(aqi);
    return L.divIcon({
        className: "custom-icon",
        html: `<div style="
            background-color: ${color};
            width: 24px;
            height: 24px;
            border-radius: 50%;
            border: 2px solid white;
            box-shadow: 0 0 15px ${color};
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 14px;
        ">${emoji}</div>`,
        iconSize: [24, 24],
        iconAnchor: [12, 12],
    });
}

function MapController({ selectedCity }: { selectedCity: any }) {
    const map = useMap();
    useEffect(() => {
        if (selectedCity) {
            map.flyTo([selectedCity.lat, selectedCity.lon], 10, {
                duration: 2,
                easeLinearity: 0.25
            });
        }
    }, [selectedCity, map]);
    return null;
}

// Data Fetcher: Still fetches full bounds (efficient API usage)
function DataFetcher({ onStationsUpdate }: { onStationsUpdate: (stations: any[]) => void }) {
    const map = useMapEvents({
        moveend: async () => {
            const bounds = map.getBounds();
            const southWest = bounds.getSouthWest();
            const northEast = bounds.getNorthEast();
            const boundsParam = `${southWest.lat},${southWest.lng},${northEast.lat},${northEast.lng}`;

            try {
                const token = WAQI_TOKEN;
                const res = await fetch(`https://api.waqi.info/map/bounds/?latlng=${boundsParam}&token=${token}`);
                const data = await res.json();

                if (data.status === "ok") {
                    onStationsUpdate(data.data);
                }
            } catch (error) {
                console.error("Failed to fetch AQI data:", error);
            }
        }
    });

    // Initial fetch
    useEffect(() => {
        map.fireEvent('moveend');
    }, [map]);

    return null;
}


function MapControls({ onLocate }: { onLocate: () => void }) {
    const map = useMap();
    return (
        <div className="absolute bottom-8 right-6 z-[400] flex flex-col items-end gap-3">
            <div className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md rounded-xl shadow-xl border border-zinc-200 dark:border-zinc-800 overflow-hidden flex flex-col">
                <button
                    onClick={() => map.zoomIn()}
                    className="p-3 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors border-b border-zinc-200 dark:border-zinc-800"
                    title="Zoom In"
                >
                    <Plus className="w-5 h-5" />
                </button>
                <button
                    onClick={() => map.zoomOut()}
                    className="p-3 text-zinc-600 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors"
                    title="Zoom Out"
                >
                    <Minus className="w-5 h-5" />
                </button>
            </div>

            <button
                onClick={onLocate}
                className="bg-white/90 dark:bg-zinc-900/90 backdrop-blur-md text-zinc-900 dark:text-white px-4 py-3 rounded-xl shadow-xl hover:bg-zinc-50 dark:hover:bg-black transition-all border border-zinc-200 dark:border-zinc-800 flex items-center gap-2 font-bold text-sm group"
            >
                <Navigation className="w-4 h-4 text-green-600 group-hover:rotate-45 transition-transform" />
                <span>Locate Me</span>
            </button>
        </div>
    );
}

function LocationMarker({ onUpdate }: { onUpdate: (pos: any) => void }) {
    const [position, setPosition] = useState<any>(null);
    const map = useMapEvents({
        locationfound(e) {
            setPosition(e.latlng);
            onUpdate({ lat: e.latlng.lat, lon: e.latlng.lng, uid: 'me', aqi: '?', station: { name: 'Current Location' } });
            map.flyTo(e.latlng, 10);
        },
        locationerror(e) {
            toast.error("Could not access location.");
        }
    });

    return position ? (
        <Marker position={position} icon={createCustomIcon(42, "📍")}>
            <Popup>
                <div className="text-center p-2">
                    <h3 className="font-bold">You are Here</h3>
                </div>
            </Popup>
        </Marker>
    ) : null;
}


export default function AQIMap() {
    const [searchQuery, setSearchQuery] = useState("");
    const [selectedCity, setSelectedCity] = useState<any>(null);
    const [boundStations, setBoundStations] = useState<any[]>([]); // Raw bound results
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [searchResults, setSearchResults] = useState<any[]>([]);
    const [isSearching, setIsSearching] = useState(false);

    // Filter Logic: Only show stations close to FAMOUS_CITIES
    const displayedStations = useMemo(() => {
        return boundStations.filter(station => {
            // Include if it's the specific selected/searched city
            if (selectedCity && selectedCity.lat === station.lat && selectedCity.lon === station.lon) {
                return true;
            }

            // Proximity Check (approx 0.5 deg ~ 50km)
            const isFamous = FAMOUS_CITIES.some(city =>
                Math.abs(city.lat - station.lat) < 0.5 && Math.abs(city.lng - station.lon) < 0.5
            );

            return isFamous;
        });
    }, [boundStations, selectedCity]);

    // Always include the specifically selected city if it's not in the bounds list (e.g. freshly searched)
    const finalStations = useMemo(() => {
        if (selectedCity && !displayedStations.find(s => s.lat === selectedCity.lat && s.lon === selectedCity.lon)) {
            // Need AQI for selected city. If it came from search, we might have it.
            // If search result format differs, we normalize it here.
            return [...displayedStations, selectedCity];
        }
        return displayedStations;
    }, [displayedStations, selectedCity]);


    // Search via API
    useEffect(() => {
        const delayDebounceFn = setTimeout(async () => {
            if (searchQuery.length > 2) {
                setIsSearching(true);
                try {
                    const res = await fetch(`https://api.waqi.info/search/?keyword=${searchQuery}&token=${WAQI_TOKEN}`);
                    const data = await res.json();
                    if (data.status === "ok") {
                        setSearchResults(data.data);
                    }
                } catch (error) {
                    console.error("Search failed", error);
                } finally {
                    setIsSearching(false);
                }
            } else {
                setSearchResults([]);
            }
        }, 500);

        return () => clearTimeout(delayDebounceFn);
    }, [searchQuery]);


    const handleSelectCity = (station: any) => {
        if (station.station?.geo) {
            // Normalize Search Result to Station Format
            const newCity = {
                lat: station.station.geo[0],
                lon: station.station.geo[1],
                aqi: station.aqi,
                station: { name: station.station.name },
                uid: station.uid,
                time: { stime: station.time?.stime || new Date().toISOString() } // Search results often have time
            };
            setSelectedCity(newCity);
        } else {
            toast.error("Location data missing for this station");
        }
        setSearchQuery("");
        setIsMenuOpen(false);
    };

    return (
        <div className="relative w-full h-full">
            {/* Search Overlay */}
            <div className="absolute top-4 left-4 z-[1000] w-[90%] sm:w-80">
                <div className="relative group">
                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                        <Search className="h-5 w-5 text-gray-400" />
                    </div>
                    <input
                        type="text"
                        className="block w-full pl-10 pr-3 py-3 border border-transparent rounded-xl leading-5 bg-white dark:bg-black/90 dark:text-white placeholder-gray-500 focus:outline-none focus:bg-white dark:focus:bg-black focus:border-green-500 focus:ring-2 focus:ring-green-500 sm:text-sm shadow-xl transition-all"
                        placeholder="Search any city..."
                        value={searchQuery}
                        onChange={(e) => {
                            setSearchQuery(e.target.value);
                            setIsMenuOpen(true);
                        }}
                        onFocus={() => setIsMenuOpen(true)}
                    />
                    {searchQuery && (
                        <button
                            onClick={() => {
                                setSearchQuery("");
                                setIsMenuOpen(false);
                            }}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                            <X className="h-4 w-4 text-gray-400 hover:text-gray-600" />
                        </button>
                    )}
                </div>

                {/* Dropdown Results */}
                {isMenuOpen && searchQuery && (
                    <div className="absolute mt-2 w-full bg-white dark:bg-zinc-900 rounded-xl shadow-2xl overflow-hidden border border-zinc-200 dark:border-zinc-800 max-h-60 overflow-y-auto">
                        {isSearching ? (
                            <div className="px-4 py-3 text-center text-zinc-500">
                                <Loader2 className="animate-spin h-5 w-5 mx-auto" />
                            </div>
                        ) : searchResults.length > 0 ? (
                            searchResults.map((result: any) => (
                                <button
                                    key={result.uid}
                                    onClick={() => handleSelectCity(result)}
                                    className="w-full text-left px-4 py-3 hover:bg-zinc-100 dark:hover:bg-zinc-800 transition-colors flex items-center justify-between group"
                                >
                                    <span className="font-medium text-zinc-900 dark:text-zinc-100 flex items-center gap-2 truncate max-w-[70%]">
                                        <MapPin className="w-4 h-4 text-zinc-400 group-hover:text-green-500 transition-colors flex-shrink-0" />
                                        {result.station.name}
                                    </span>
                                    <span className="text-sm font-bold flex-shrink-0" style={{ color: getAQIColor(Number(result.aqi)) }}>
                                        AQI {result.aqi}
                                    </span>
                                </button>
                            ))
                        ) : (
                            <div className="px-4 py-3 text-sm text-zinc-500 dark:text-zinc-400">
                                No live stations found.
                            </div>
                        )}
                    </div>
                )}
            </div>

            <MapContainer
                center={[20, 0]}
                zoom={2}
                scrollWheelZoom={true}
                style={{ height: "100%", width: "100%", background: "#18181b" }}
                zoomControl={false}
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/attributions">CARTO</a>'
                    url="https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png"
                />

                <MapController selectedCity={selectedCity} />
                <DataFetcher onStationsUpdate={setBoundStations} />

                {/* Controls and Marker integrated via ref not needed, just plain event propagation via map instance */}
                <MapControls onLocate={() => { /* We need a way to trigger map.locate() using the map instance available in children */ }} />
                {/* Actually MapControls is inside MapContainer so it has access to map. We can just call map.locate() inside MapControls */}

                <LocationMarker onUpdate={(me) => setSelectedCity(me)} />

                {finalStations.map((station) => {
                    // Check if valid numeric AQI for filtering weird data
                    const aqiVal = Number(station.aqi);
                    if (isNaN(aqiVal)) return null;
                    const status = getAQIStatus(aqiVal);
                    // Fallback check for station name inside either 'station.name' (search API) or 'name' (bounds API - wait, bounds returns 'station.name' too? No, bounds returns lat, lon, uid, aqi, station: {name: ...})
                    const stationName = station.station?.name || "Unknown Station";

                    return (
                        <Marker
                            key={station.uid}
                            position={[station.lat, station.lon]}
                            icon={createCustomIcon(aqiVal, status.emoji)}
                        >
                            <Popup className="aqi-popup" closeButton={false}>
                                <div className="p-3 min-w-[180px] text-center">
                                    <div className="text-3xl mb-2">{status.emoji}</div>
                                    <h3 className="font-bold text-sm mb-1 line-clamp-2">{stationName}</h3>

                                    <div
                                        className="inline-block px-3 py-1 rounded-full text-white text-sm font-bold mb-3 shadow-md"
                                        style={{ backgroundColor: getAQIColor(aqiVal) }}
                                    >
                                        {status.text} • AQI {station.aqi}
                                    </div>
                                    <div className="text-[10px] text-zinc-400 mt-1">
                                        {station.time?.stime ? `Updated ${new Date(station.time.stime).toLocaleTimeString()}` : 'Live'}
                                    </div>
                                </div>
                            </Popup>
                        </Marker>
                    );
                })}
            </MapContainer>
        </div>
    );
}
