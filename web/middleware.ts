import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const allowedOrigins = [
    "http://localhost:3000",
    "http://localhost:1420",
    "tauri://localhost",
    "https://tauri.localhost",
    "https://biofocus-nmvz.vercel.app"
];

export function middleware(request: NextRequest) {
    const origin = request.headers.get("origin");

    // Handle preflight OPTIONS request
    if (request.method === "OPTIONS") {
        // If the origin is allowed, return 200 with CORS headers
        if (origin && allowedOrigins.includes(origin)) {
            return new NextResponse(null, {
                status: 200,
                headers: {
                    "Access-Control-Allow-Origin": origin,
                    "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
                    "Access-Control-Allow-Headers": "Content-Type, Authorization, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Date, X-Api-Version",
                    "Access-Control-Max-Age": "86400",
                    "Access-Control-Allow-Credentials": "true",
                },
            });
        }
        // Fallback for unknown origins on OPTIONS
        return new NextResponse(null, { status: 204 });
    }

    // Handle actual request
    const response = NextResponse.next();

    if (origin && allowedOrigins.includes(origin)) {
        response.headers.set("Access-Control-Allow-Origin", origin);
        response.headers.set("Access-Control-Allow-Methods", "GET, POST, PUT, DELETE, OPTIONS");
        response.headers.set("Access-Control-Allow-Headers", "Content-Type, Authorization, X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Date, X-Api-Version");
        response.headers.set("Access-Control-Allow-Credentials", "true");
    }

    return response;
}

export const config = {
    matcher: "/api/:path*",
};
