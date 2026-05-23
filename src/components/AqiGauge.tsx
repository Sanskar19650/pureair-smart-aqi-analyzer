import React from 'react';
import { motion } from 'motion/react';

interface AqiGaugeProps {
  value: number;
  label: string;
}

export const AqiGauge: React.FC<AqiGaugeProps> = ({ value, label }) => {
  const normalizedValue = Math.min(Math.max(value, 0), 500);
  const percentage = (normalizedValue / 500) * 100;
  
  // Calculate color based on AQI
  const getColor = (aqi: number) => {
    if (aqi <= 50) return '#10b981'; // emerald-500
    if (aqi <= 100) return '#eab308'; // yellow-500
    if (aqi <= 150) return '#f97316'; // orange-500
    if (aqi <= 200) return '#ef4444'; // red-500
    if (aqi <= 300) return '#a855f7'; // purple-500
    return '#881337'; // rose-900
  };

  const color = getColor(value);

  return (
    <div className="relative flex flex-col items-center justify-center w-full aspect-square max-w-[240px]">
      <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
        {/* Background track */}
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="transparent"
          stroke="currentColor"
          strokeWidth="8"
          className="text-gray-100"
        />
        {/* Value track */}
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="transparent"
          stroke={color}
          strokeWidth="8"
          strokeDasharray="282.7"
          initial={{ strokeDashoffset: 282.7 }}
          animate={{ strokeDashoffset: 282.7 - (282.7 * percentage) / 100 }}
          transition={{ duration: 1.5, ease: "easeOut" }}
          strokeLinecap="round"
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span 
          key={value}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-5xl font-black tracking-tight"
          style={{ color }}
        >
          {value}
        </motion.span>
        <span className="text-xs font-bold uppercase tracking-widest text-gray-400 mt-1">
          AQI {label}
        </span>
      </div>
    </div>
  );
};
