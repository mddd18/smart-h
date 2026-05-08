import React from "react";
import { useHome } from "../context/HomeContext";
import { DeviceCard } from "../components/DeviceCard";
import { CloudRain, Thermometer, Droplets, Zap } from "lucide-react";
import { motion } from "motion/react";
import { Area, AreaChart, ResponsiveContainer, Tooltip, XAxis } from "recharts";

const usageData = [
  { time: "00:00", value: 400 },
  { time: "04:00", value: 300 },
  { time: "08:00", value: 1200 },
  { time: "12:00", value: 1500 },
  { time: "16:00", value: 1800 },
  { time: "20:00", value: 2400 },
  { time: "23:59", value: 800 },
];

export function Dashboard() {
  const { devices, toggleDevice, stats } = useHome();

  const activeDevices = devices.filter((d) => d.isOn).length;
  const quickAccessDevices = devices.slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Greeting & Weather */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Qayrılı kún, Azizbek!</h2>
          <p className="text-gray-500 dark:text-gray-400 text-lg">
            Siziń úyińizde barlıǵı jaqsı. {activeDevices} qurılma islep tur.
          </p>
        </div>
        
        <div className="flex gap-4">
          <div className="flex items-center gap-3 bg-white dark:bg-gray-900 px-5 py-4 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
            <div className="p-3 bg-blue-50 text-blue-500 dark:bg-blue-500/10 dark:text-blue-400 rounded-2xl">
              <CloudRain size={24} />
            </div>
            <div>
              <p className="text-sm text-gray-500 dark:text-gray-400 font-medium">Sırtqı hawa</p>
              <p className="text-xl font-bold">18°C</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <motion.div whileHover={{ y: -4 }} className="bg-gradient-to-br from-orange-400 to-red-500 p-6 rounded-3xl text-white shadow-lg shadow-orange-500/20">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <Thermometer size={24} />
            </div>
          </div>
          <p className="text-orange-50 font-medium mb-1">Úy temperaturası</p>
          <h3 className="text-4xl font-bold">{stats.temperature}°C</h3>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="bg-gradient-to-br from-blue-400 to-cyan-500 p-6 rounded-3xl text-white shadow-lg shadow-blue-500/20">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-white/20 rounded-xl backdrop-blur-sm">
              <Droplets size={24} />
            </div>
          </div>
          <p className="text-blue-50 font-medium mb-1">Ízǵarlıq</p>
          <h3 className="text-4xl font-bold">{stats.humidity}%</h3>
        </motion.div>

        <motion.div whileHover={{ y: -4 }} className="bg-white dark:bg-gray-900 p-6 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
          <div className="flex justify-between items-start mb-4">
            <div className="p-2 bg-yellow-100 text-yellow-600 dark:bg-yellow-500/10 dark:text-yellow-500 rounded-xl">
              <Zap size={24} />
            </div>
            <span className="text-sm font-semibold text-green-500 bg-green-50 dark:bg-green-500/10 px-2 py-1 rounded-lg">
              -12%
            </span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 font-medium mb-1">Energiya tutınıwı</p>
          <h3 className="text-3xl font-bold">{stats.powerUsage} <span className="text-xl text-gray-400 font-medium">kWh</span></h3>
        </motion.div>
      </div>

      {/* Quick Access Devices */}
      <div>
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-xl font-bold">Tez kiriw</h3>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {quickAccessDevices.map((device) => (
            <DeviceCard
              key={device.id}
              device={device}
              onToggle={toggleDevice}
            />
          ))}
        </div>
      </div>

      {/* Energy Chart */}
      <div className="bg-white dark:bg-gray-900 p-6 md:p-8 rounded-3xl shadow-sm border border-gray-100 dark:border-gray-800">
        <h3 className="text-xl font-bold mb-6">Búgingi energiya sarplanıwı</h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={usageData} margin={{ top: 0, right: 0, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                  <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                </linearGradient>
              </defs>
              <XAxis dataKey="time" axisLine={false} tickLine={false} tick={{ fill: '#9ca3af', fontSize: 12 }} dy={10} />
              <Tooltip 
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 20px rgba(0,0,0,0.1)' }}
              />
              <Area 
                type="monotone" 
                dataKey="value" 
                stroke="#3b82f6" 
                strokeWidth={3}
                fillOpacity={1} 
                fill="url(#colorUsage)" 
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
