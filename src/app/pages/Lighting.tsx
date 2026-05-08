import React, { useState } from "react";
import { useHome } from "../context/HomeContext";
import { DeviceCard } from "../components/DeviceCard";
import { Slider } from "../components/Slider";
import { Lightbulb, Sun } from "lucide-react";

export function Lighting() {
  const { devices, toggleDevice, updateDeviceValue, updateDeviceColor } = useHome();
  const lights = devices.filter((d) => d.type === "light");
  
  const [selectedLight, setSelectedLight] = useState(lights[0]);

  // Keep selected light in sync with global state
  const currentLight = lights.find(l => l.id === selectedLight?.id) || lights[0];

  const colors = [
    "#ffffff", // White
    "#fef08a", // Warm yellow
    "#fbcfe8", // Pink
    "#a855f7", // Purple
    "#3b82f6", // Blue
    "#22c55e", // Green
    "#ef4444", // Red
  ];

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">Jarıqlandırıw</h2>
        <p className="text-gray-500 dark:text-gray-400">Úydegi barlıq jarıqlandırıw qurılmaların basqarıw.</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Lights List */}
        <div className="lg:col-span-2">
          <div className="grid grid-cols-2 gap-4 md:gap-6">
            {lights.map((light) => (
              <DeviceCard
                key={light.id}
                device={light}
                onToggle={toggleDevice}
                onClick={() => setSelectedLight(light)}
              />
            ))}
          </div>
        </div>

        {/* Selected Light Controls */}
        <div className="bg-white dark:bg-gray-900 rounded-3xl p-6 shadow-sm border border-gray-100 dark:border-gray-800 h-fit sticky top-24">
          <div className="flex items-center gap-4 mb-8">
            <div 
              className="w-16 h-16 rounded-2xl flex items-center justify-center transition-colors shadow-inner"
              style={{ 
                backgroundColor: currentLight.isOn ? currentLight.color : '#f3f4f6',
                color: currentLight.isOn && currentLight.color !== '#ffffff' ? '#ffffff' : '#6b7280'
              }}
            >
              <Lightbulb size={32} />
            </div>
            <div>
              <h3 className="text-xl font-bold">{currentLight.name}</h3>
              <p className="text-gray-500">{currentLight.room}</p>
            </div>
          </div>

          <div className="space-y-8 opacity-100 transition-opacity" style={{ opacity: currentLight.isOn ? 1 : 0.5 }}>
            {/* Brightness */}
            <div>
              <div className="flex justify-between items-center mb-4">
                <span className="font-medium">Jarıqlıq (Brightness)</span>
                <span className="text-gray-500">{currentLight.value}%</span>
              </div>
              <div className="flex items-center gap-4">
                <Sun size={20} className="text-gray-400" />
                <Slider 
                  value={currentLight.value || 0} 
                  onChange={(val) => {
                    if (currentLight.isOn) updateDeviceValue(currentLight.id, val);
                  }} 
                />
                <Sun size={24} className="text-gray-600 dark:text-gray-300" />
              </div>
            </div>

            {/* Colors */}
            <div>
              <span className="font-medium block mb-4">Reń (Color)</span>
              <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    onClick={() => {
                      if (currentLight.isOn) updateDeviceColor(currentLight.id, color);
                    }}
                    className={`w-10 h-10 rounded-full transition-transform focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 dark:focus:ring-offset-gray-900 ${
                      currentLight.color === color ? "scale-110 ring-2 ring-gray-400 dark:ring-gray-500 ring-offset-2 dark:ring-offset-gray-900" : "hover:scale-105"
                    }`}
                    style={{ backgroundColor: color, border: color === '#ffffff' ? '1px solid #e5e7eb' : 'none' }}
                  />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
