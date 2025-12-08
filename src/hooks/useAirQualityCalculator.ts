import { useMemo } from 'react';

export enum RoomSize {
    Small = "SMALL",
    Medium = "MEDIUM",
    Large = "LARGE",
}

export interface AirQualityInputs {
    outdoorAQI: number;
    windowStatus: "OPEN" | "CLOSED";
    roomSize: RoomSize;
    durationClosed: number; // in minutes
}

export interface AirQualityResult {
    estimatedCO2: number;
    brainScore: number;
}

export class AirQualityCalculator {
    private static BASELINE_CO2 = 420;

    public static getCO2Rate(roomSize: RoomSize): number {
        switch (roomSize) {
            case RoomSize.Small:
                return 600; // ppm per hour
            case RoomSize.Medium:
                return 400; // ppm per hour
            case RoomSize.Large:
                return 200; // ppm per hour
            default:
                return 400;
        }
    }

    public static calculate(inputs: AirQualityInputs): AirQualityResult {
        const { windowStatus, roomSize, durationClosed } = inputs;

        let estimatedCO2 = this.BASELINE_CO2;

        if (windowStatus === "CLOSED") {
            const rate = this.getCO2Rate(roomSize);
            const hours = durationClosed / 60;
            estimatedCO2 = this.BASELINE_CO2 + (rate * hours);
        }

        // Calculate Brain Score
        // Logic: CO2 affects cognitive function.
        // 420 ppm (Fresh Air) -> 100 Score
        // 1000 ppm (Drowsy) -> ~70 Score
        // 2500 ppm (Hazard) -> 0 Score

        let brainScore = 100;
        if (estimatedCO2 > this.BASELINE_CO2) {
            const excessCO2 = estimatedCO2 - this.BASELINE_CO2;
            // Linear decay model: Drop 1 point for every ~20 ppm increase
            const drop = excessCO2 / 20;
            brainScore = Math.max(0, 100 - drop);
        }

        return {
            estimatedCO2: Math.round(estimatedCO2),
            brainScore: Math.round(brainScore),
        };
    }
}

export const useAirQualityCalculator = (inputs: AirQualityInputs): AirQualityResult => {
    return useMemo(() => AirQualityCalculator.calculate(inputs), [
        inputs.outdoorAQI,
        inputs.windowStatus,
        inputs.roomSize,
        inputs.durationClosed
    ]);
};
