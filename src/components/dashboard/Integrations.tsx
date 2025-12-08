import React, { useState, useEffect } from 'react';
import { updateSlackStatus } from '../../lib/slack';
import { sendDiscordWebhook, sendTeamsWebhook } from '../../lib/webhooks';

export const Integrations: React.FC = () => {
    // Slack State
    const [slackToken, setSlackToken] = useState(() => localStorage.getItem("flowstate_slack_token") || "");
    const [slackEnabled, setSlackEnabled] = useState(() => localStorage.getItem("flowstate_slack_enabled") === "true");

    // Discord State
    const [discordUrl, setDiscordUrl] = useState(() => localStorage.getItem("flowstate_discord_url") || "");
    const [discordEnabled, setDiscordEnabled] = useState(() => localStorage.getItem("flowstate_discord_enabled") === "true");

    // Teams State
    const [teamsUrl, setTeamsUrl] = useState(() => localStorage.getItem("flowstate_teams_url") || "");
    const [teamsEnabled, setTeamsEnabled] = useState(() => localStorage.getItem("flowstate_teams_enabled") === "true");

    const [testing, setTesting] = useState<string | null>(null);
    const [status, setStatus] = useState<"IDLE" | "SUCCESS" | "ERROR">("IDLE");

    // Persistence
    useEffect(() => {
        localStorage.setItem("flowstate_slack_token", slackToken);
        localStorage.setItem("flowstate_slack_enabled", String(slackEnabled));
        localStorage.setItem("flowstate_discord_url", discordUrl);
        localStorage.setItem("flowstate_discord_enabled", String(discordEnabled));
        localStorage.setItem("flowstate_teams_url", teamsUrl);
        localStorage.setItem("flowstate_teams_enabled", String(teamsEnabled));
    }, [slackToken, slackEnabled, discordUrl, discordEnabled, teamsUrl, teamsEnabled]);

    const handleTestSlack = async () => {
        setTesting("slack");
        setStatus("IDLE");
        const success = await updateSlackStatus(slackToken, {
            status_text: "Testing FlowState Air",
            status_emoji: ":robot_face:",
            status_expiration: Math.floor(Date.now() / 1000) + 60
        });
        setStatus(success ? "SUCCESS" : "ERROR");
        setTesting(null);
    };

    const handleTestDiscord = async () => {
        setTesting("discord");
        setStatus("IDLE");
        const success = await sendDiscordWebhook(discordUrl, "🧪 Testing FlowState Air Alert");
        setStatus(success ? "SUCCESS" : "ERROR");
        setTesting(null);
    };

    const handleTestTeams = async () => {
        setTesting("teams");
        setStatus("IDLE");
        const success = await sendTeamsWebhook(teamsUrl, "🧪 Testing FlowState Air Alert");
        setStatus(success ? "SUCCESS" : "ERROR");
        setTesting(null);
    };

    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h2 className="text-lg font-bold text-green-600 dark:text-green-400 uppercase tracking-wider">Productivity Shield</h2>
                <p className="text-xs text-gray-500 dark:text-zinc-500">Auto-broadcast status when CO2 is high.</p>
            </div>

            <div className="flex-1 overflow-y-auto space-y-6 pr-2">

                {/* Slack Section */}
                <div className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-lg p-4 space-y-4 shadow-sm dark:shadow-none">
                    <div className="flex justify-between items-center">
                        <div className="font-bold text-gray-700 dark:text-zinc-300 flex items-center gap-2">
                            <span className="text-lg">💬</span> Slack Status
                        </div>
                        <button
                            onClick={() => setSlackEnabled(!slackEnabled)}
                            className={`w-10 h-5 rounded-full transition-colors relative ${slackEnabled ? "bg-green-500" : "bg-gray-300 dark:bg-zinc-700"}`}
                        >
                            <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${slackEnabled ? "translate-x-5" : ""}`} />
                        </button>
                    </div>

                    {slackEnabled && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                            <input
                                type="password"
                                value={slackToken}
                                onChange={(e) => setSlackToken(e.target.value)}
                                placeholder="xoxp-..."
                                className="w-full bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-zinc-700 rounded px-3 py-2 text-xs text-gray-900 dark:text-zinc-300 focus:border-green-500 outline-none font-mono"
                            />
                            <button
                                onClick={handleTestSlack}
                                disabled={!!testing || !slackToken}
                                className="text-[10px] bg-zinc-800 hover:bg-zinc-700 px-2 py-1 rounded text-zinc-400"
                            >
                                {testing === "slack" ? "Testing..." : "Test Slack"}
                            </button>
                            <details className="text-[10px] text-zinc-500 cursor-pointer">
                                <summary className="hover:text-zinc-300">How to get a token?</summary>
                                <ol className="list-decimal pl-4 mt-1 space-y-1 text-zinc-600">
                                    <li>Go to <a href="#" className="text-blue-400 hover:underline">api.slack.com/apps</a></li>
                                    <li>Create App &rarr; OAuth & Permissions</li>
                                    <li>Add Scope: <code className="bg-zinc-800 px-1 rounded">users.profile:write</code></li>
                                    <li>Install to Workspace & copy User OAuth Token</li>
                                </ol>
                            </details>
                        </div>
                    )}
                </div>

                {/* Discord Section */}
                <div className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-lg p-4 space-y-4 shadow-sm dark:shadow-none">
                    <div className="flex justify-between items-center">
                        <div className="font-bold text-gray-700 dark:text-zinc-300 flex items-center gap-2">
                            <span className="text-lg">🎮</span> Discord Webhook
                        </div>
                        <button
                            onClick={() => setDiscordEnabled(!discordEnabled)}
                            className={`w-10 h-5 rounded-full transition-colors relative ${discordEnabled ? "bg-green-500" : "bg-gray-300 dark:bg-zinc-700"}`}
                        >
                            <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${discordEnabled ? "translate-x-5" : ""}`} />
                        </button>
                    </div>

                    {discordEnabled && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                            <input
                                type="password"
                                value={discordUrl}
                                onChange={(e) => setDiscordUrl(e.target.value)}
                                placeholder="https://discord.com/api/webhooks/..."
                                className="w-full bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-zinc-700 rounded px-3 py-2 text-xs text-gray-900 dark:text-zinc-300 focus:border-green-500 outline-none font-mono"
                            />
                            <button
                                onClick={handleTestDiscord}
                                disabled={!!testing || !discordUrl}
                                className="text-[10px] bg-zinc-800 hover:bg-zinc-700 px-2 py-1 rounded text-zinc-400"
                            >
                                {testing === "discord" ? "Testing..." : "Test Discord"}
                            </button>
                            <details className="text-[10px] text-zinc-500 cursor-pointer">
                                <summary className="hover:text-zinc-300">How to get a webhook?</summary>
                                <ol className="list-decimal pl-4 mt-1 space-y-1 text-zinc-600">
                                    <li>Right-click Channel &rarr; Edit Channel</li>
                                    <li>Integrations &rarr; Webhooks &rarr; New Webhook</li>
                                    <li>Copy Webhook URL</li>
                                </ol>
                            </details>
                        </div>
                    )}
                </div>

                {/* Teams Section */}
                <div className="bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-lg p-4 space-y-4 shadow-sm dark:shadow-none">
                    <div className="flex justify-between items-center">
                        <div className="font-bold text-gray-700 dark:text-zinc-300 flex items-center gap-2">
                            <span className="text-lg">🏢</span> Teams Webhook
                        </div>
                        <button
                            onClick={() => setTeamsEnabled(!teamsEnabled)}
                            className={`w-10 h-5 rounded-full transition-colors relative ${teamsEnabled ? "bg-green-500" : "bg-gray-300 dark:bg-zinc-700"}`}
                        >
                            <div className={`absolute top-1 left-1 w-3 h-3 bg-white rounded-full transition-transform ${teamsEnabled ? "translate-x-5" : ""}`} />
                        </button>
                    </div>

                    {teamsEnabled && (
                        <div className="space-y-2 animate-in fade-in slide-in-from-top-2">
                            <input
                                type="password"
                                value={teamsUrl}
                                onChange={(e) => setTeamsUrl(e.target.value)}
                                placeholder="https://outlook.office.com/webhook/..."
                                className="w-full bg-gray-50 dark:bg-black/40 border border-gray-300 dark:border-zinc-700 rounded px-3 py-2 text-xs text-gray-900 dark:text-zinc-300 focus:border-green-500 outline-none font-mono"
                            />
                            <button
                                onClick={handleTestTeams}
                                disabled={!!testing || !teamsUrl}
                                className="text-[10px] bg-zinc-800 hover:bg-zinc-700 px-2 py-1 rounded text-zinc-400"
                            >
                                {testing === "teams" ? "Testing..." : "Test Teams"}
                            </button>
                            <details className="text-[10px] text-zinc-500 cursor-pointer">
                                <summary className="hover:text-zinc-300">How to get a webhook?</summary>
                                <ol className="list-decimal pl-4 mt-1 space-y-1 text-zinc-600">
                                    <li>Channel &rarr; ... (More) &rarr; Connectors</li>
                                    <li>Search "Incoming Webhook" &rarr; Configure</li>
                                    <li>Copy the URL</li>
                                </ol>
                            </details>
                        </div>
                    )}
                </div>

                {status === "SUCCESS" && (
                    <div className="text-xs text-green-400 text-center py-2">✅ Test Message Sent!</div>
                )}
                {status === "ERROR" && (
                    <div className="text-xs text-red-400 text-center py-2">❌ Connection Failed. Check URL/Token.</div>
                )}

            </div>

            {/* Premium Upsell Badge */}
            <div className="mt-auto bg-gradient-to-r from-yellow-100 dark:from-yellow-900/20 to-transparent border-l-2 border-yellow-500 p-4 shrink-0">
                <div className="text-xs text-yellow-600 dark:text-yellow-500 font-bold uppercase mb-1">Pro Feature Active</div>
                <div className="text-[10px] text-gray-500 dark:text-zinc-500">
                    You are on the <span className="text-gray-700 dark:text-zinc-300">Early Adopter Plan</span>. This feature will be $5/mo in v1.0.
                </div>
            </div>
            {/* Pro Tip Footer */}
            <div className="mt-8 text-center border-t border-gray-200 dark:border-zinc-900 pt-4">
                <p className="text-[10px] text-gray-500 dark:text-zinc-500 italic">
                    💡 <strong className="text-gray-400 dark:text-zinc-400">Pro Tip:</strong> Automating your "Offline" status reduces decision fatigue and protects your deep work blocks.
                </p>
            </div>
        </div>
    );
};
