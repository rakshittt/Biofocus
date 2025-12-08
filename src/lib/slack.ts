export interface SlackStatus {
    status_text: string;
    status_emoji: string;
    status_expiration?: number; // Unix timestamp
}

export async function updateSlackStatus(token: string, status: SlackStatus): Promise<boolean> {
    if (!token) return false;

    try {
        // Slack API: users.profile.set
        // Note: This requires the 'users.profile:write' scope
        const response = await fetch('https://slack.com/api/users.profile.set', {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json; charset=utf-8',
            },
            body: JSON.stringify({
                profile: {
                    status_text: status.status_text,
                    status_emoji: status.status_emoji,
                    status_expiration: status.status_expiration || 0,
                }
            }),
        });

        const data = await response.json();

        if (!data.ok) {
            console.error("Slack API Error:", data.error);
            return false;
        }

        return true;
    } catch (error) {
        console.error("Failed to update Slack status:", error);
        return false;
    }
}
