const API_URL = import.meta.env.PROD
    ? "https://biofocus-nmvz.vercel.app/api"
    : "http://localhost:3000/api";

export const api = {
    async login(email: string, password: string) {
        // Since NextAuth uses CSRF tokens and cookies, for a desktop app we might need a different flow
        // or use the credentials provider directly via a custom API route if NextAuth's default endpoints are tricky with Tauri.
        // For now, let's assume we hit a custom login endpoint or use NextAuth's REST API.

        // Actually, with NextAuth credentials, we can POST to /api/auth/callback/credentials
        const res = await fetch(`${API_URL}/auth/callback/credentials`, {
            method: "POST",
            headers: { "Content-Type": "application/x-www-form-urlencoded" },
            body: new URLSearchParams({
                email,
                password,
                redirect: "false",
                json: "true",
                csrfToken: await getCsrfToken()
            }),
            credentials: "include"
        });

        if (!res.ok) throw new Error("Login failed");
        return res.json();
    },

    async signup(email: string, password: string, name: string) {
        // We need to create a custom signup route in Next.js since NextAuth doesn't handle signup by default
        const res = await fetch(`${API_URL}/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, name }),
            credentials: "include"
        });

        if (!res.ok) throw new Error("Signup failed");
        return res.json();
    },

    async getLocations() {
        const res = await fetch(`${API_URL}/locations`, { credentials: "include" });
        if (!res.ok) throw new Error("Failed to fetch locations");
        return res.json();
    },

    async addLocation(location: { name: string, lat: number, lon: number, displayName: string }) {
        const res = await fetch(`${API_URL}/locations`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(location),
            credentials: "include"
        });
        if (!res.ok) throw new Error("Failed to add location");
        return res.json();
    },

    async deleteLocation(id: number) {
        const res = await fetch(`${API_URL}/locations/${id}`, {
            method: "DELETE",
            credentials: "include"
        });
        if (!res.ok) throw new Error("Failed to delete location");
        return res.json();
    }
};

async function getCsrfToken() {
    const res = await fetch(`${API_URL}/auth/csrf`, { credentials: "include" });
    const data = await res.json();
    return data.csrfToken;
}
