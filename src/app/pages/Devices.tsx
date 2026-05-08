import React, { useState } from "react";
import { useHome } from "../context/HomeContext";
import { DeviceCard } from "../components/DeviceCard";
import { Filter } from "lucide-react";

export function Devices() {
  const { devices, toggleDevice } = useHome();
  const [filter, setFilter] = useState<string>("all");

  const rooms = ["all", ...Array.from(new Set(devices.map((d) => d.room)))];

  const filteredDevices = filter === "all" 
    ? devices 
    : devices.filter((d) => d.room === filter);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">Barlıq qurılmalar</h2>
        <p className="text-gray-500 dark:text-gray-400">Úyińizdegi aqıllı qurılmalardı kóriw hám basqarıw.</p>
      </div>

      <div className="flex items-center gap-4 overflow-x-auto pb-4 [&::-webkit-scrollbar]:hidden [-ms-overflow-style:none] [scrollbar-width:none]">
        <div className="flex items-center gap-2 text-gray-500 mr-2">
          <Filter size={18} />
          <span className="font-medium text-sm">Xonalar:</span>
        </div>
        {rooms.map((room) => (
          <button
            key={room}
            onClick={() => setFilter(room)}
            className={`px-5 py-2 rounded-full whitespace-nowrap text-sm font-medium transition-colors ${
              filter === room
                ? "bg-blue-600 text-white shadow-md shadow-blue-500/20"
                : "bg-white dark:bg-gray-900 text-gray-600 dark:text-gray-300 border border-gray-200 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800"
            }`}
          >
            {room === "all" ? "Barlıǵı" : room}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filteredDevices.map((device) => (
          <DeviceCard
            key={device.id}
            device={device}
            onToggle={toggleDevice}
          />
        ))}
      </div>
    </div>
  );
}
