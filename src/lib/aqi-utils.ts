import { AqiInfo, AqiLevel } from "../types";

export function getAqiInfo(aqi: number): AqiInfo {
  if (aqi <= 50) {
    return {
      level: 'Good',
      color: 'text-emerald-500 bg-emerald-50 border-emerald-200',
      description: 'Air quality is considered satisfactory, and air pollution poses little or no risk.',
      advice: 'Enjoy your outdoor activities!'
    };
  } else if (aqi <= 100) {
    return {
      level: 'Moderate',
      color: 'text-yellow-500 bg-yellow-50 border-yellow-200',
      description: 'Air quality is acceptable; however, for some pollutants there may be a moderate health concern for a very small number of people who are unusually sensitive to air pollution.',
      advice: 'Sensitive individuals should limit prolonged outdoor exertion.'
    };
  } else if (aqi <= 150) {
    return {
      level: 'Unhealthy for Sensitive Groups',
      color: 'text-orange-500 bg-orange-50 border-orange-200',
      description: 'Members of sensitive groups may experience health effects. The general public is not likely to be affected.',
      advice: 'People with respiratory or heart disease, the elderly and children should limit outdoor exertion.'
    };
  } else if (aqi <= 200) {
    return {
      level: 'Unhealthy',
      color: 'text-red-500 bg-red-50 border-red-200',
      description: 'Everyone may begin to experience health effects; members of sensitive groups may experience more serious health effects.',
      advice: 'Avoid prolonged outdoor exertion; everyone else should limit outdoor exertion.'
    };
  } else if (aqi <= 300) {
    return {
      level: 'Very Unhealthy',
      color: 'text-purple-500 bg-purple-50 border-purple-200',
      description: 'Health alert: everyone may experience more serious health effects.',
      advice: 'Avoid all outdoor exertion.'
    };
  } else {
    return {
      level: 'Hazardous',
      color: 'text-rose-900 bg-rose-100 border-rose-300',
      description: 'Health warnings of emergency conditions. The entire population is more likely to be affected.',
      advice: 'Remain indoors and keep activity levels low.'
    };
  }
}

// Simple prediction mock for now
export function predictPollutionSource(data: { co2: number, pm25: number }): string {
  if (data.co2 > 1000 && data.pm25 < 50) return "Poor Ventilation / Human Activity";
  if (data.pm25 > 150) return "Industrial Emissions / Wildfire Smoke";
  if (data.co2 > 800 && data.pm25 > 100) return "Vehicle Traffic / Urban Smog";
  return "Normal Background Levels";
}
