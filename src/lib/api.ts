const API_URL = import.meta.env.PROD
    ? "https://biofocus-nmvz.vercel.app/api"
    : "http://localhost:3000/api";

const handleResponse = async (res: Response) => {
    if (!res.ok) {
        let errorMessage = "API Error";
        try {
            const errorData = await res.json();
            errorMessage = errorData.error || errorData.message || res.statusText;
        } catch {
            errorMessage = res.statusText;
        }
        throw new Error(errorMessage);
    }
    return res.json();
};

export const api = {
    async login(email: string, password: string) {
        try {
            const csrfToken = await getCsrfToken();
            const res = await fetch(`${API_URL}/auth/callback/credentials`, {
                method: "POST",
                headers: { "Content-Type": "application/x-www-form-urlencoded" },
                body: new URLSearchParams({
                    email,
                    password,
                    redirect: "false",
                    json: "true",
                    csrfToken
                }),
                credentials: "include"
            });

            if (!res.ok) {
                // NextAuth specifically returns 401/403 for bad credentials often
                if (res.status === 401) throw new Error("Invalid email or password");
                await handleResponse(res);
            }

            const data = await res.json();
            // NextAuth might return 200 but with an "url" pointing to error=CredentialsSignin
            if (data.url && data.url.includes("error=CredentialsSignin")) {
                throw new Error("Invalid email or password");
            }

            return data;
        } catch (error: any) {
            console.error("Login Error:", error);
            throw new Error(error.message || "Login failed due to network or server error");
        }
    },

    async signup(email: string, password: string, name: string) {
        const res = await fetch(`${API_URL}/signup`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email, password, name }),
            credentials: "include"
        });
        return handleResponse(res);
    },

    async getLocations() {
        const res = await fetch(`${API_URL}/locations`, { credentials: "include" });
        return handleResponse(res);
    },

    async addLocation(location: { name: string, lat: number, lon: number, displayName: string }) {
        const res = await fetch(`${API_URL}/locations`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(location),
            credentials: "include"
        });
        return handleResponse(res);
    },

    async deleteLocation(id: number) {
        const res = await fetch(`${API_URL}/locations/${id}`, {
            method: "DELETE",
            credentials: "include"
        });
        return handleResponse(res);
    },

    async getSession() {
        const res = await fetch(`${API_URL}/auth/session`, { credentials: "include" });
        if (!res.ok) return null; // Session might be missing/expired, don't throw, just return null
        return res.json();
    }
};

async function getCsrfToken(retries = 3): Promise<string> {
    try {
        const res = await fetch(`${API_URL}/auth/csrf`, { credentials: "include" });
        if (!res.ok) throw new Error("Failed to fetch CSRF token");
        const data = await res.json();
        return data.csrfToken;
    } catch (e) {
        if (retries > 0) {
            await new Promise(r => setTimeout(r, 1000)); // Wait 1s
            return getCsrfToken(retries - 1);
        }
        throw e;
    }
}
