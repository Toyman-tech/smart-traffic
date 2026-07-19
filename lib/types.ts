export interface TelemetryReading {
  carCount: number;
  speed: number;
  temperature: number;
  humidity: number;
  timestamp: string;
}

export interface CarLog {
  id: string;
  carID: number;
  speed: number;
  temperature: number;
  humidity: number;
  timestamp: string;
}

export interface SpeedHistoryPoint {
  time: string;
  speed: number;
  temperature?: number;
  humidity?: number;
  carCount?: number;
}

export type ConnectionMode = 'firebase' | 'demo';
