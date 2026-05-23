export interface AirQualityData {
  id?: string;
  timestamp: number;
  aqi: number;
  temperature: number;
  humidity: number;
  co2: number;
  pm25: number;
  source?: string;
}

export type AqiLevel = 'Good' | 'Moderate' | 'Unhealthy for Sensitive Groups' | 'Unhealthy' | 'Very Unhealthy' | 'Hazardous';

export interface AqiInfo {
  level: AqiLevel;
  color: string;
  description: string;
  advice: string;
}
