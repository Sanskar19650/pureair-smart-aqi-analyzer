import React, { useState } from 'react';
import { AirQualityData } from '../types';
import { Radio, Thermometer, Droplets, Wind, Plus, Trash2 } from 'lucide-react';

interface SensorPanelProps {
  onAddData: (data: AirQualityData) => void;
  onClear: () => void;
}

export const SensorPanel: React.FC<SensorPanelProps> = ({ onAddData, onClear }) => {
  const [values, setValues] = useState({
    aqi: 45,
    temp: 24,
    hum: 45,
    co2: 400,
    pm25: 12
  });

  const sendMockData = () => {
    onAddData({
      timestamp: Date.now(),
      aqi: values.aqi,
      temperature: values.temp,
      humidity: values.hum,
      co2: values.co2,
      pm25: values.pm25,
      source: 'MQ135/DHT11 Sim'
    });
  };

  return (
    <div className="bg-gray-900 text-white rounded-3xl p-6 shadow-xl">
      <div className="flex items-center gap-2 mb-6">
        <Radio className="text-emerald-400 animate-pulse" size={20} />
        <h3 className="font-bold tracking-tight">Sensor Simulation Node</h3>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="space-y-4">
          <div>
            <label className="text-[10px] uppercase font-bold text-gray-500 block mb-1">AQI Level</label>
            <input 
              type="range" min="0" max="500" value={values.aqi} 
              onChange={e => setValues({...values, aqi: parseInt(e.target.value)})}
              className="w-full accent-emerald-500"
            />
            <div className="text-xs text-emerald-400 mt-1 font-mono">{values.aqi} AQI</div>
          </div>
          <div>
            <label className="text-[10px] uppercase font-bold text-gray-500 block mb-1">Temp (°C)</label>
            <input 
              type="range" min="0" max="50" value={values.temp} 
              onChange={e => setValues({...values, temp: parseInt(e.target.value)})}
              className="w-full accent-orange-500"
            />
            <div className="text-xs text-orange-400 mt-1 font-mono">{values.temp}°C</div>
          </div>
        </div>
        <div className="space-y-4">
          <div>
            <label className="text-[10px] uppercase font-bold text-gray-500 block mb-1">CO2 (ppm)</label>
            <input 
              type="range" min="300" max="2500" value={values.co2} 
              onChange={e => setValues({...values, co2: parseInt(e.target.value)})}
              className="w-full accent-blue-500"
            />
            <div className="text-xs text-blue-400 mt-1 font-mono">{values.co2} ppm</div>
          </div>
          <div>
            <label className="text-[10px] uppercase font-bold text-gray-500 block mb-1">PM2.5</label>
            <input 
              type="range" min="0" max="300" value={values.pm25} 
              onChange={e => setValues({...values, pm25: parseInt(e.target.value)})}
              className="w-full accent-purple-500"
            />
            <div className="text-xs text-purple-400 mt-1 font-mono">{values.pm25} µg/m³</div>
          </div>
        </div>
      </div>

      <div className="flex gap-2">
        <button 
          onClick={sendMockData}
          className="flex-1 flex items-center justify-center gap-2 bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-3 rounded-2xl transition-all active:scale-95"
        >
          <Plus size={18} />
          Push Data
        </button>
        <button 
          onClick={onClear}
          className="px-4 bg-gray-800 hover:bg-red-900 text-gray-400 hover:text-white rounded-2xl transition-all"
        >
          <Trash2 size={18} />
        </button>
      </div>
    </div>
  );
};
