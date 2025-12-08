export interface AQIData {
    city: string;
    aqi: number; // PM2.5 value
    lastUpdated: string;
    distance?: number; // Distance in meters
    isRegional?: boolean; // True if data is from > 1.5km away
}

export async function fetchAQIByCoords(lat: number, lon: number): Promise<AQIData | null> {
    try {
        // 1. Try Hyper-local search (1.5km)
        let url = `https://api.openaq.org/v2/latest?coordinates=${lat},${lon}&radius=1500&parameter=pm25&limit=1&order_by=distance`;

        const headers: HeadersInit = {};
        const apiKey = import.meta.env.VITE_OPENAQ_API_KEY;
        if (apiKey) {
            headers['X-API-Key'] = apiKey;
        }

        let response = await fetch(url, { headers });
        let data = await response.json();
        let isRegional = false;

        // 2. Fallback to Regional search (25km) if no local station found
        if (!data.results || data.results.length === 0) {
            console.log("No local station found (<1.5km). Switching to regional search.");
            url = `https://api.openaq.org/v2/latest?coordinates=${lat},${lon}&radius=25000&parameter=pm25&limit=1&order_by=distance`;
            response = await fetch(url, { headers });
            data = await response.json();
            isRegional = true;
        }

        if (data.results && data.results.length > 0) {
            const result = data.results[0];
            const measurement = result.measurements.find((m: any) => m.parameter === "pm25");

            if (measurement) {
                return {
                    city: result.city || result.location || "Unknown Location",
                    aqi: Math.round(measurement.value),
                    lastUpdated: measurement.lastUpdated,
                    distance: result.distance,
                    isRegional: isRegional
                };
            }
        }

        console.warn("No station found nearby.");
        return null;

    } catch (error) {
        console.error("Failed to fetch AQI:", error);
        return null;
    }
}
