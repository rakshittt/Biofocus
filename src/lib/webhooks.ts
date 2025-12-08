export async function sendDiscordWebhook(url: string, message: string): Promise<boolean> {
    if (!url) return false;

    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                content: message,
                username: "FlowState Air",
                avatar_url: "https://cdn-icons-png.flaticon.com/512/2933/2933116.png" // Generic leaf/air icon
            }),
        });

        return response.ok;
    } catch (error) {
        console.error("Failed to send Discord webhook:", error);
        return false;
    }
}

export async function sendTeamsWebhook(url: string, message: string): Promise<boolean> {
    if (!url) return false;

    try {
        // Teams uses "MessageCard" format for simple webhooks
        const response = await fetch(url, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                "@type": "MessageCard",
                "@context": "http://schema.org/extensions",
                "themeColor": "0076D7",
                "summary": "FlowState Air Alert",
                "sections": [{
                    "activityTitle": "FlowState Air Alert",
                    "activitySubtitle": "High CO2 Detected",
                    "activityImage": "https://cdn-icons-png.flaticon.com/512/2933/2933116.png",
                    "text": message
                }]
            }),
        });

        return response.ok;
    } catch (error) {
        console.error("Failed to send Teams webhook:", error);
        return false;
    }
}
