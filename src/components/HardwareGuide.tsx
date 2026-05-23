import React from 'react';
import { Cpu, Terminal, Wifi, Cloud } from 'lucide-react';

export const HardwareGuide = () => {
  return (
    <div className="bg-white rounded-3xl p-6 shadow-sm border border-neutral-100">
      <div className="flex items-center gap-2 mb-6">
        <Cpu className="text-indigo-600" size={20} />
        <h3 className="font-bold text-neutral-800">Arduino/NodeMCU Setup</h3>
      </div>
      
      <div className="space-y-6">
        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-black shrink-0">1</div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-neutral-800">Pin Configuration</h4>
            <p className="text-xs text-neutral-500">Connect MQ135 (A0) and DHT11 (D2) to your NodeMCU board. Ensure 5V power for MQ135.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-black shrink-0">2</div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-neutral-800">Firmware Logic</h4>
            <p className="text-xs text-neutral-500">Use Arduino IDE with ESP8266WiFi.h and Firebase-ESP-Client libraries to transmit data.</p>
          </div>
        </div>

        <div className="flex gap-4">
          <div className="w-8 h-8 rounded-full bg-neutral-100 flex items-center justify-center text-xs font-black shrink-0">3</div>
          <div className="space-y-1">
            <h4 className="text-sm font-bold text-neutral-800">API Connection</h4>
            <p className="text-xs text-neutral-500">The software expects a JSON payload containing AQI, Temperature, and Humidity values.</p>
          </div>
        </div>
      </div>

      <div className="mt-8 p-4 bg-neutral-900 rounded-2xl">
        <div className="flex items-center gap-2 mb-2 text-emerald-400">
          <Terminal size={12} />
          <span className="text-[10px] font-bold uppercase">Sample Arduino Snippet</span>
        </div>
        <pre className="text-[10px] text-gray-400 font-mono overflow-x-auto">
{`void loop() {
  float h = dht.readHumidity();
  float t = dht.readTemperature();
  int aqi = analogRead(MQ135);
  
  FirebaseJson content;
  content.set("aqi", aqi);
  content.set("temp", t);
  Firebase.RTDB.setJSON(&fbdo, "/data", &content);
}`}
        </pre>
      </div>
    </div>
  );
};
