import React, { useEffect, useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, ReferenceLine } from 'recharts';
import { getHistory, HistoryPoint, analyzeHistory, HistoryAnalysis } from '../../lib/history';
import { useTheme } from '../../context/ThemeContext';

type TimeRange = "3H" | "6H" | "12H" | "24H" | "7D";

export const HistoryView: React.FC = () => {
    const { theme } = useTheme();
    const [data, setData] = useState<HistoryPoint[]>([]);
    const [filteredData, setFilteredData] = useState<HistoryPoint[]>([]);
    const [analysis, setAnalysis] = useState<HistoryAnalysis | null>(null);
    const [timeRange, setTimeRange] = useState<TimeRange>("24H");

    useEffect(() => {
        const history = getHistory();
        setData(history);
    }, []);

    useEffect(() => {
        const now = Date.now();
        let filtered = data;

        if (timeRange !== "7D") {
            const hours = parseInt(timeRange.replace("H", ""));
            const cutoff = now - (hours * 60 * 60 * 1000);
            filtered = data.filter(p => p.timestamp >= cutoff);
        }
        // 7D is all data (since we cap at 7 days)

        setFilteredData(filtered);
        setAnalysis(analyzeHistory(filtered));
    }, [data, timeRange]);

    const formatTime = (timestamp: number) => {
        if (timeRange === "7D") {
            return new Date(timestamp).toLocaleDateString([], { weekday: 'short', hour: 'numeric' });
        }
        return new Date(timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    };

    return (
        <div className="h-full flex flex-col">
            <div className="mb-6 flex justify-between items-end">
                <div>
                    <h2 className="text-lg font-bold text-green-600 dark:text-green-400 uppercase tracking-wider">Cognitive History</h2>
                    <p className="text-xs text-gray-500 dark:text-zinc-500">Performance over time</p>
                </div>
                <div className="flex bg-gray-100 dark:bg-zinc-900 rounded p-1 border border-gray-200 dark:border-zinc-800">
                    {(["3H", "6H", "12H", "24H", "7D"] as TimeRange[]).map(range => (
                        <button
                            key={range}
                            onClick={() => setTimeRange(range)}
                            className={`px-3 py-1 text-xs rounded transition-colors ${timeRange === range
                                ? "bg-white dark:bg-zinc-800 text-green-600 dark:text-white shadow-sm"
                                : "text-gray-500 dark:text-zinc-500 hover:text-gray-900 dark:hover:text-zinc-300"}`}
                        >
                            {range}
                        </button>
                    ))}
                </div>
            </div>

            {filteredData.length === 0 ? (
                <div className="h-[400px] w-full bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-lg flex flex-col items-center justify-center text-gray-400 dark:text-zinc-500">
                    <div className="text-4xl mb-2">📉</div>
                    <div className="text-sm">No history recorded yet.</div>
                    <div className="text-xs mt-1">Keep the app running to track your Brain Score.</div>
                </div>
            ) : (
                <div className="h-[400px] w-full bg-white dark:bg-zinc-900/50 border border-gray-200 dark:border-zinc-800 rounded-lg p-4 shadow-sm dark:shadow-none">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={filteredData}>
                            <defs>
                                <linearGradient id="scoreGradient" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="0%" stopColor={theme === 'dark' ? "#4ade80" : "#16a34a"} stopOpacity={0.8} />
                                    <stop offset="60%" stopColor={theme === 'dark' ? "#facc15" : "#eab308"} stopOpacity={0.5} />
                                    <stop offset="100%" stopColor={theme === 'dark' ? "#ef4444" : "#dc2626"} stopOpacity={0.2} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="timestamp"
                                tickFormatter={formatTime}
                                stroke={theme === 'dark' ? "#52525b" : "#d1d5db"}
                                tick={{ fill: theme === 'dark' ? '#71717a' : '#6b7280', fontSize: 10 }}
                                minTickGap={50}
                            />
                            <YAxis
                                domain={[0, 100]}
                                stroke={theme === 'dark' ? "#52525b" : "#d1d5db"}
                                tick={{ fill: theme === 'dark' ? '#71717a' : '#6b7280', fontSize: 10 }}
                            />
                            <Tooltip
                                contentStyle={{
                                    backgroundColor: theme === 'dark' ? '#18181b' : '#ffffff',
                                    borderColor: theme === 'dark' ? '#27272a' : '#e5e7eb',
                                    color: theme === 'dark' ? '#fff' : '#111827'
                                }}
                                labelFormatter={(label) => formatTime(label)}
                            />
                            <ReferenceLine y={80} stroke={theme === 'dark' ? "#4ade80" : "#16a34a"} strokeDasharray="3 3" label={{ value: "OPTIMAL", fill: theme === 'dark' ? "#4ade80" : "#16a34a", fontSize: 10, position: 'insideTopRight' }} />
                            <ReferenceLine y={50} stroke={theme === 'dark' ? "#ef4444" : "#dc2626"} strokeDasharray="3 3" label={{ value: "BRAIN FOG", fill: theme === 'dark' ? "#ef4444" : "#dc2626", fontSize: 10, position: 'insideBottomRight' }} />
                            <Area
                                type="monotone"
                                dataKey="brainScore"
                                stroke={theme === 'dark' ? "#4ade80" : "#16a34a"}
                                fill="url(#scoreGradient)"
                                strokeWidth={2}
                                isAnimationActive={false}
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            )}

            <div className="mt-4 grid grid-cols-4 gap-4">
                <div className="bg-white dark:bg-zinc-900 p-3 rounded border border-gray-200 dark:border-zinc-800 shadow-sm dark:shadow-none">
                    <div className="text-[10px] text-gray-500 dark:text-zinc-500 uppercase">Avg Score</div>
                    <div className="text-xl font-bold text-gray-900 dark:text-white">
                        {analysis?.averageScore || 0}%
                    </div>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-3 rounded border border-gray-200 dark:border-zinc-800 shadow-sm dark:shadow-none">
                    <div className="text-[10px] text-gray-500 dark:text-zinc-500 uppercase">Peak Hour</div>
                    <div className="text-xl font-bold text-yellow-500 dark:text-yellow-400">
                        {analysis?.peakHour || "N/A"}
                    </div>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-3 rounded border border-gray-200 dark:border-zinc-800 shadow-sm dark:shadow-none">
                    <div className="text-[10px] text-gray-500 dark:text-zinc-500 uppercase">Deep Work</div>
                    <div className="text-xl font-bold text-green-600 dark:text-green-400">
                        {analysis?.deepWorkMinutes || 0} <span className="text-xs text-gray-500 dark:text-zinc-600">min</span>
                    </div>
                </div>
                <div className="bg-white dark:bg-zinc-900 p-3 rounded border border-gray-200 dark:border-zinc-800 shadow-sm dark:shadow-none">
                    <div className="text-[10px] text-gray-500 dark:text-zinc-500 uppercase">Brain Fog</div>
                    <div className="text-xl font-bold text-red-600 dark:text-red-400">
                        {analysis?.fogMinutes || 0} <span className="text-xs text-gray-500 dark:text-zinc-600">min</span>
                    </div>
                </div>
            </div>


            {/* Pro Tip Footer */}
            <div className="mt-6 text-center">
                <p className="text-[10px] text-gray-500 dark:text-zinc-500 italic">
                    💡 <strong className="text-gray-400 dark:text-zinc-400">Pro Tip:</strong> Identify your "Peak Hour" and schedule your most demanding creative work for that time.
                </p>
            </div>
        </div>
    );
};
