import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Bell, 
  Wind, 
  Thermometer, 
  Droplets, 
  Info, 
  History, 
  AlertTriangle,
  RefreshCw,
  Globe,
  Settings
} from 'lucide-react';
import { AirQualityData } from './types';
import { getAqiInfo, predictPollutionSource } from './lib/aqi-utils';
import { cn } from './lib/utils';
import { AqiGauge } from './components/AqiGauge';
import { TrendChart } from './components/TrendChart';
import { AiAnalysis } from './components/AiAnalysis';
import { SensorPanel } from './components/SensorPanel';
import { HardwareGuide } from './components/HardwareGuide';

// Mock initial data
const INITIAL_DATA: AirQualityData[] = [
  { timestamp: Date.now() - 3600000 * 5, aqi: 42, temperature: 22, humidity: 40, co2: 390, pm25: 8 },
  { timestamp: Date.now() - 3600000 * 4, aqi: 48, temperature: 23, humidity: 41, co2: 410, pm25: 10 },
  { timestamp: Date.now() - 3600000 * 3, aqi: 55, temperature: 24, humidity: 43, co2: 450, pm25: 14 },
  { timestamp: Date.now() - 3600000 * 2, aqi: 62, temperature: 25, humidity: 45, co2: 520, pm25: 18 },
  { timestamp: Date.now() - 3600000 * 1, aqi: 58, temperature: 24, humidity: 44, co2: 480, pm25: 15 },
];

export default function App() {
  const [data, setData] = useState<AirQualityData[]>(() => {
    const saved = localStorage.getItem('aqi_history');
    return saved ? JSON.parse(saved) : INITIAL_DATA;
  });
  
  const [isLive, setIsLive] = useState(true);

  useEffect(() => {
    localStorage.setItem('aqi_history', JSON.stringify(data));
  }, [data]);

  const latest = useMemo(() => data[data.length - 1], [data]);
  const aqiInfo = useMemo(() => getAqiInfo(latest.aqi), [latest.aqi]);
  const sourcePrediction = useMemo(() => predictPollutionSource({ co2: latest.co2, pm25: latest.pm25 }), [latest]);

  const addDataPoint = (newData: AirQualityData) => {
    setData(prev => [...prev.slice(-49), newData]); // Keep last 50 points
  };

  const clearHistory = () => {
    if (confirm('Clear all historical sensor data?')) {
      setData([latest]);
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 text-neutral-900 font-sans selection:bg-indigo-100">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-bottom border-neutral-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-indigo-600 p-2 rounded-2xl shadow-lg shadow-indigo-200">
              <Wind className="text-white" size={24} />
            </div>
            <div>
              <h1 className="text-xl font-black tracking-tight leading-none">PURE AIR</h1>
              <span className="text-[10px] font-bold text-neutral-400 tracking-widest uppercase">Smart AQI Analyzer v1.0</span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-2 px-3 py-1.5 bg-neutral-100 rounded-full">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-xs font-bold text-neutral-600">CONNECTED: NODE_01</span>
            </div>
            <button className="p-2.5 rounded-2xl hover:bg-neutral-100 transition-colors text-neutral-500">
              <Bell size={20} />
            </button>
            <button className="p-2.5 rounded-2xl hover:bg-neutral-100 transition-colors text-neutral-500">
              <Settings size={20} />
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Left Column: Real-time Monitor */}
          <div className="lg:col-span-8 space-y-8">
            <section className="bg-white rounded-[40px] p-8 shadow-sm border border-neutral-100 overflow-hidden relative">
              <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
                <div className="flex justify-center">
                  <AqiGauge value={latest.aqi} label={aqiInfo.level} />
                </div>
                
                <div className="space-y-6">
                  <div>
                    <div className={cn("inline-block px-4 py-1.5 rounded-full text-xs font-bold uppercase tracking-wider mb-3 border", aqiInfo.color)}>
                      {aqiInfo.level}
                    </div>
                    <h2 className="text-3xl font-black text-neutral-800 leading-tight">
                      Atmospheric Summary
                    </h2>
                    <p className="text-neutral-500 mt-2 text-sm leading-relaxed">
                      {aqiInfo.description}
                    </p>
                  </div>

                  <div className="bg-neutral-50 rounded-3xl p-5 border border-neutral-100">
                    <div className="flex items-start gap-3">
                      <div className="p-2 bg-white rounded-xl shadow-sm">
                        <Info className="text-indigo-600" size={18} />
                      </div>
                      <div>
                        <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Health Recommendation</span>
                        <p className="text-neutral-700 text-sm font-medium mt-0.5">{aqiInfo.advice}</p>
                      </div>
                    </div>
                  </div>

                  <div className="flex gap-4">
                    <div className="flex-1 bg-neutral-50 rounded-2xl p-4 text-center group hover:bg-orange-50 transition-colors">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Thermometer size={14} className="text-orange-500" />
                        <span className="text-[10px] font-bold text-neutral-400 uppercase">Temp</span>
                      </div>
                      <span className="text-lg font-black text-neutral-800">{latest.temperature}°C</span>
                    </div>
                    <div className="flex-1 bg-neutral-50 rounded-2xl p-4 text-center group hover:bg-blue-50 transition-colors">
                      <div className="flex items-center justify-center gap-2 mb-1">
                        <Droplets size={14} className="text-blue-500" />
                        <span className="text-[10px] font-bold text-neutral-400 uppercase">Humidity</span>
                      </div>
                      <span className="text-lg font-black text-neutral-800">{latest.humidity}%</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Pollutant Grid */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
                {[
                  { label: 'CO2', value: latest.co2, unit: 'ppm', icon: Wind, color: 'text-blue-500' },
                  { label: 'PM2.5', value: latest.pm25, unit: 'µg/m³', icon: AlertTriangle, color: 'text-purple-500' },
                  { label: 'NO2', value: (latest.aqi * 0.15).toFixed(1), unit: 'ppb', icon: Globe, color: 'text-emerald-500' },
                  { label: 'O3', value: (latest.aqi * 0.22).toFixed(1), unit: 'ppb', icon: RefreshCw, color: 'text-yellow-500' },
                ].map((p, i) => (
                  <div key={i} className="bg-neutral-50/50 border border-neutral-100 rounded-2xl p-4">
                    <div className="flex items-center gap-2 mb-2">
                      <p.icon size={12} className={p.color} />
                      <span className="text-[10px] font-black text-neutral-400 uppercase">{p.label}</span>
                    </div>
                    <div className="flex items-baseline gap-1">
                      <span className="text-lg font-black">{p.value}</span>
                      <span className="text-[10px] font-bold text-neutral-400">{p.unit}</span>
                    </div>
                  </div>
                ))}
              </div>

              {/* Trend Preview Button */}
              <div className="mt-8 pt-8 border-t border-neutral-100">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <History size={18} className="text-neutral-400" />
                    <h3 className="font-bold text-neutral-800">AQI Trend History</h3>
                  </div>
                  <div className="flex gap-2">
                    <span className="px-3 py-1 bg-indigo-50 text-indigo-600 text-[10px] font-black rounded-full uppercase">Real-time</span>
                  </div>
                </div>
                <TrendChart data={data} />
              </div>
            </section>

            {/* AI Analysis Row */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <AiAnalysis data={data} />
              <div className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100">
                <div className="flex items-center gap-2 mb-4">
                  <Globe className="text-indigo-500" size={20} />
                  <h3 className="font-bold text-neutral-800">Pollution Source Analysis</h3>
                </div>
                <div className="space-y-4">
                  <div className="p-4 bg-neutral-50 rounded-2xl border border-neutral-100">
                    <span className="text-[10px] font-black text-neutral-400 uppercase tracking-widest">Inferred Source</span>
                    <p className="text-xl font-bold text-neutral-800 mt-1">{sourcePrediction}</p>
                    <div className="mt-4 grid grid-cols-2 gap-4">
                      <div>
                        <span className="text-[10px] font-bold text-neutral-400 uppercase">CO2 Level</span>
                        <div className="text-sm font-mono font-medium">{latest.co2} ppm</div>
                      </div>
                      <div>
                        <span className="text-[10px] font-bold text-neutral-400 uppercase">PM2.5</span>
                        <div className="text-sm font-mono font-medium">{latest.pm25} µg/m³</div>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border-2 border-dashed border-neutral-100 rounded-2xl flex items-center justify-center gap-3">
                    <AlertTriangle size={20} className={cn("transition-colors", latest.aqi > 100 ? "text-red-500 animate-bounce" : "text-neutral-200")} />
                    <p className="text-xs text-neutral-400 font-medium italic">
                      {latest.aqi > 100 ? "Active pollution alert detected!" : "System performing background monitoring."}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Simulation & Node Info */}
          <div className="lg:col-span-4 space-y-8">
            <SensorPanel onAddData={addDataPoint} onClear={clearHistory} />

            <section className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-neutral-800 flex items-center gap-2">
                  <RefreshCw size={18} className="text-indigo-500" />
                  System Logs
                </h3>
                <span className="text-[10px] font-black text-neutral-300 uppercase">Last 10 Events</span>
              </div>
              <div className="space-y-3 font-mono text-[11px]">
                {data.slice(-10).reverse().map((log, i) => (
                  <div key={i} className="flex items-center justify-between pb-2 border-b border-neutral-50 last:border-0">
                    <span className="text-neutral-400">{new Date(log.timestamp).toLocaleTimeString()}</span>
                    <span className={cn(
                      "font-bold",
                      log.aqi > 150 ? "text-red-500" : log.aqi > 50 ? "text-yellow-600" : "text-emerald-500"
                    )}>
                      AQI {log.aqi}
                    </span>
                    <span className="text-neutral-300 uppercase text-[9px]">{log.source || 'SYS'}</span>
                  </div>
                ))}
              </div>
            </section>

            <HardwareGuide />

            <div className="rounded-3xl p-1 bg-gradient-to-br from-indigo-500 to-purple-600 shadow-xl shadow-indigo-200">
              <div className="bg-white rounded-[calc(1.5rem-4px)] p-6 text-center">
                <div className="w-12 h-12 bg-indigo-50 rounded-2xl flex items-center justify-center mx-auto mb-4">
                  <Bell className="text-indigo-600" size={24} />
                </div>
                <h4 className="font-bold text-neutral-800">Smart Alerts Active</h4>
                <p className="text-xs text-neutral-500 mt-2 mb-4">Push notifications are configured for AQI thresholds above 150.</p>
                <button className="w-full py-2.5 bg-neutral-900 text-white text-xs font-black uppercase tracking-widest rounded-xl hover:bg-neutral-800 transition-colors">
                  Setup API Webhook
                </button>
              </div>
            </div>
          </div>
        </div>
      </main>

      <footer className="max-w-7xl mx-auto px-6 py-12 border-t border-neutral-100 text-center">
        <p className="text-neutral-400 text-xs font-medium uppercase tracking-[0.2em]">
          Powered by MQ135 & DHT11 Technology • Cloud Integrated
        </p>
      </footer>
    </div>
  );
}
