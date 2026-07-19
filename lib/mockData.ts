import { TelemetryReading, CarLog } from './types';

// Helper to generate current timestamp formatted like ESP32 output "YYYY-MM-DD HH:mm:ss"
export function formatTimestamp(date: Date = new Date()): string {
  const pad = (n: number) => n.toString().padStart(2, '0');
  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());
  const seconds = pad(date.getSeconds());
  return `${year}-${month}-${day} ${hours}:${minutes}:${seconds}`;
}

// Generate realistic live reading
export function generateMockReading(currentCount: number = 18): TelemetryReading {
  // 25% chance of speed spike above 60 to showcase alert banner & UI highlight
  const isHighSpeed = Math.random() < 0.25;
  const speed = isHighSpeed 
    ? parseFloat((61 + Math.random() * 22).toFixed(1)) 
    : parseFloat((35 + Math.random() * 22).toFixed(1));
  
  const carCountChange = Math.floor(Math.random() * 3) - 1; // -1, 0, or 1
  const newCount = Math.max(1, currentCount + carCountChange);

  return {
    carCount: newCount,
    speed,
    temperature: parseFloat((26 + Math.random() * 5).toFixed(1)),
    humidity: parseFloat((58 + Math.random() * 15).toFixed(1)),
    timestamp: formatTimestamp(),
  };
}

// Initial set of historical logs for car_logs collection
export function generateMockHistoricalLogs(count: number = 45): CarLog[] {
  const logs: CarLog[] = [];
  const now = new Date();

  for (let i = 0; i < count; i++) {
    const timeOffsetMs = i * 180000 + Math.floor(Math.random() * 60000); // approx 3 mins apart
    const logDate = new Date(now.getTime() - timeOffsetMs);
    
    // Create occasional high speed cars (> 60 kph)
    const isSpeeding = i % 5 === 0;
    const speed = isSpeeding
      ? parseFloat((62 + Math.random() * 18).toFixed(1))
      : parseFloat((32 + Math.random() * 25).toFixed(1));

    logs.push({
      id: `log_${count - i}`,
      carID: 1000 + (count - i),
      speed,
      temperature: parseFloat((25 + Math.random() * 6).toFixed(1)),
      humidity: parseFloat((55 + Math.random() * 20).toFixed(1)),
      timestamp: formatTimestamp(logDate),
    });
  }

  return logs;
}
