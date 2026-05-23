import React, { useState } from 'react';
import { GoogleGenAI } from "@google/genai";
import { AirQualityData } from '../types';
import { Brain, Loader2, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface AiAnalysisProps {
  data: AirQualityData[];
}

export const AiAnalysis: React.FC<AiAnalysisProps> = ({ data }) => {
  const [analysis, setAnalysis] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const performAnalysis = async () => {
    if (data.length === 0) return;
    setLoading(true);
    try {
      const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
      const current = data[data.length - 1];
      const history = data.slice(-10).map(d => `AQI: ${d.aqi}, CO2: ${d.co2}, PM2.5: ${d.pm25}, Temp: ${d.temperature}°C, Hum: ${d.humidity}%`).join('\n');

      const prompt = `
        Analyze this indoor air quality data from MQ135 and DHT11 sensors:
        Current: AQI ${current.aqi}, Temp ${current.temperature}°C, Hum ${current.humidity}%, CO2 ${current.co2}ppm, PM2.5 ${current.pm25}µg/m³.
        
        Recent History:
        ${history}

        Task:
        1. Identify potential pollution sources (traffic, ventilation, cooking, dust).
        2. Provide 2 actionable health tips.
        3. Predict trend for next 2 hours based on humidity/temp patterns.
        Keep it concise, professional, and helpful. Use bullet points.
      `;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
      });

      setAnalysis(response.text || "Unable to generate analysis at this time.");
    } catch (error) {
      console.error("AI Analysis Error:", error);
      setAnalysis("Error: Please check your AI Studio secrets for GEMINI_API_KEY.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-gray-100 h-full flex flex-col">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
            <Brain size={20} />
          </div>
          <h3 className="font-bold text-gray-800">Smart AI Insights</h3>
        </div>
        <button 
          onClick={performAnalysis}
          disabled={loading || data.length === 0}
          className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded-xl text-sm font-semibold hover:bg-indigo-700 disabled:opacity-50 transition-all shadow-md shadow-indigo-100"
        >
          {loading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />}
          {loading ? 'Analyzing...' : 'Generate Insights'}
        </button>
      </div>

      <AnimatePresence mode="wait">
        {analysis ? (
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="prose prose-sm prose-indigo max-w-none text-gray-600"
          >
            <div className="bg-indigo-50/50 rounded-2xl p-4 border border-indigo-100">
              {analysis.split('\n').map((line, i) => (
                <p key={i} className="mb-2 last:mb-0">{line}</p>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center flex-1 py-8 text-center text-gray-400"
          >
            <Brain size={48} className="mb-3 opacity-20" />
            <p className="text-sm">Click generate to receive an AI-powered <br/> environmental pollution analysis.</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
