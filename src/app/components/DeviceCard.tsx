import React from "react";
import { Device } from "../context/HomeContext";
import { Toggle } from "./Toggle";
import { Lightbulb, Tv, Thermometer, Lock, Camera, Zap } from "lucide-react";
import { motion } from "motion/react";

interface DeviceCardProps {
  device: Device;
  onToggle: (id: string) => void;
  onClick?: () => void;
}

const iconMap = {
  light: Lightbulb,
  tv: Tv,
  ac: Thermometer,
  lock: Lock,
  camera: Camera,
};

export function DeviceCard({ device, onToggle, onClick }: DeviceCardProps) {
  const Icon = iconMap[device.type] || Zap;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      className={`relative p-5 rounded-3xl cursor-pointer overflow-hidden transition-all duration-300 ${
        device.isOn
          ? "bg-white dark:bg-gray-800 shadow-xl shadow-blue-500/10 ring-1 ring-blue-500/20"
          : "bg-gray-50 dark:bg-gray-900/50 shadow-sm border border-gray-100 dark:border-gray-800"
      }`}
      onClick={onClick}
    >
      <div className="flex justify-between items-start mb-4">
        <div
          className={`p-3 rounded-2xl flex items-center justify-center transition-colors ${
            device.isOn
              ? "bg-blue-100 text-blue-600 dark:bg-blue-500/20 dark:text-blue-400"
              : "bg-gray-200 text-gray-500 dark:bg-gray-800 dark:text-gray-400"
          }`}
        >
          <Icon size={24} />
        </div>
        <div onClick={(e) => e.stopPropagation()}>
          <Toggle checked={device.isOn} onChange={() => onToggle(device.id)} />
        </div>
      </div>
      <div>
        <h3 className="font-semibold text-gray-900 dark:text-white truncate">
          {device.name}
        </h3>
        <p className="text-sm text-gray-500 dark:text-gray-400 truncate">
          {device.room}
        </p>
      </div>
      {device.isOn && device.value !== undefined && (
        <div className="mt-3 text-xs font-medium text-blue-600 dark:text-blue-400">
          {device.type === "ac" ? `${device.value}°C` : `${device.value}%`}
        </div>
      )}
    </motion.div>
  );
}
