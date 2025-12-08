export interface CityResult {
    name: string;
    lat: number;
    lon: number;
    country: string;
    displayName: string;
}

export async function searchCity(query: string): Promise<CityResult[]> {
    if (query.length < 2) return [];

    try {
        // Nominatim Search API
        const url = `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(query)}&limit=5`;

        const response = await fetch(url, {
            headers: {
                'User-Agent': 'FlowStateAir/1.0' // Required by Nominatim usage policy
            }
        });

        if (!response.ok) {
            throw new Error(`Geocoding Error: ${response.statusText}`);
        }

        const data = await response.json();

        return data.map((item: any) => ({
            name: item.name,
            lat: parseFloat(item.lat),
            lon: parseFloat(item.lon),
            country: item.address?.country || "",
            displayName: item.display_name,
        }));

    } catch (error) {
        console.error("Failed to search city:", error);
        return [];
    }
}

export async function reverseGeocode(lat: number, lon: number): Promise<string | null> {
    const url = `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lon}`;

    try {
        const response = await fetch(url, {
            headers: {
                'User-Agent': 'FlowStateAir/1.0'
            }
        });

        if (!response.ok) return null;

        const data = await response.json();

        // Try to find the most relevant name (suburb, city, town, etc.)
        const address = data.address;
        if (address) {
            return address.suburb || address.neighbourhood || address.city || address.town || address.village || data.name || "Unknown Location";
        }

        return data.name || null;
    } catch (error) {
        console.error("Reverse geocoding failed:", error);
        return null;
    }
}
