const STORAGE_KEY = "flowstate_history";

export interface HistoryPoint {
    timestamp: number;
    co2: number;
    brainScore: number;
}

export interface HistoryAnalysis {
    deepWorkMinutes: number;
    fogMinutes: number;
    averageScore: number;
    peakHour: string;
}

export function saveDataPoint(co2: number, brainScore: number) {
    const points = getHistory();
    points.push({
        timestamp: Date.now(),
        co2,
        brainScore
    });

    // Keep only last 10080 points (7 days @ 1 min interval)
    if (points.length > 10080) {
        points.shift();
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(points));
}

export function getHistory(): HistoryPoint[] {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : [];
    } catch (e) {
        return [];
    }
}

export function analyzeHistory(points: HistoryPoint[]): HistoryAnalysis {
    if (points.length === 0) {
        return { deepWorkMinutes: 0, fogMinutes: 0, averageScore: 0, peakHour: "N/A" };
    }

    let totalScore = 0;
    let deepWorkCount = 0;
    let fogCount = 0;
    const hourScores: Record<number, { total: number, count: number }> = {};

    points.forEach(p => {
        totalScore += p.brainScore;
        if (p.brainScore >= 80) deepWorkCount++;
        if (p.brainScore <= 50) fogCount++;

        const hour = new Date(p.timestamp).getHours();
        if (!hourScores[hour]) hourScores[hour] = { total: 0, count: 0 };
        hourScores[hour].total += p.brainScore;
        hourScores[hour].count++;
    });

    // Find peak hour
    let bestHour = -1;
    let maxAvg = -1;
    for (const h in hourScores) {
        const avg = hourScores[h].total / hourScores[h].count;
        if (avg > maxAvg) {
            maxAvg = avg;
            bestHour = parseInt(h);
        }
    }

    // Format peak hour (e.g., "10 AM")
    const peakHourStr = bestHour !== -1 ? new Date(0, 0, 0, bestHour).toLocaleTimeString([], { hour: 'numeric', hour12: true }) : "N/A";

    return {
        deepWorkMinutes: deepWorkCount, // Assuming 1 point = 1 minute
        fogMinutes: fogCount,
        averageScore: Math.round(totalScore / points.length),
        peakHour: peakHourStr
    };
}

export function exportToCSV(points: HistoryPoint[]): void {
    const headers = "Timestamp,CO2 (ppm),Brain Score (%)\n";
    const rows = points.map(p => {
        const date = new Date(p.timestamp).toLocaleString();
        return `${date},${p.co2},${p.brainScore}`;
    }).join("\n");

    const csvContent = "data:text/csv;charset=utf-8," + headers + rows;
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "flowstate_history.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
}
