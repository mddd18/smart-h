import React, { createContext, useContext, useState, ReactNode } from "react";

export type DeviceType = "light" | "ac" | "tv" | "lock" | "camera";

export interface Device {
  id: string;
  name: string;
  room: string;
  type: DeviceType;
  isOn: boolean;
  value?: number; // Brightness or Temperature
  color?: string; // Hex for lights
}

interface HomeContextType {
  devices: Device[];
  toggleDevice: (id: string) => void;
  updateDeviceValue: (id: string, value: number) => void;
  updateDeviceColor: (id: string, color: string) => void;
  stats: {
    temperature: number;
    humidity: number;
    powerUsage: number;
  };
}

const defaultDevices: Device[] = [
  { id: "1", name: "Tiykarg'ı jarıq", room: "Miymanxana", type: "light", isOn: true, value: 80, color: "#fef08a" },
  { id: "2", name: "Kondicioner", room: "Miymanxana", type: "ac", isOn: false, value: 22 },
  { id: "3", name: "Televizor", room: "Miymanxana", type: "tv", isOn: false },
  { id: "4", name: "Asxana jarıǵı", room: "Asxana", type: "light", isOn: false, value: 100, color: "#ffffff" },
  { id: "5", name: "Kofe mashina", room: "Asxana", type: "tv", isOn: false },
  { id: "6", name: "Tungi jarıq", room: "Jataqxana", type: "light", isOn: true, value: 30, color: "#a855f7" },
  { id: "7", name: "Kondicioner", room: "Jataqxana", type: "ac", isOn: true, value: 24 },
  { id: "8", name: "Tiykarg'ı esik qulpı", room: "Sırtqı", type: "lock", isOn: true },
  { id: "9", name: "Kamera (Aldıńǵı)", room: "Sırtqı", type: "camera", isOn: true },
  { id: "10", name: "Kamera (Baxsha)", room: "Sırtqı", type: "camera", isOn: true },
];

const HomeContext = createContext<HomeContextType | undefined>(undefined);

export function HomeProvider({ children }: { children: ReactNode }) {
  const [devices, setDevices] = useState<Device[]>(defaultDevices);

  const toggleDevice = (id: string) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, isOn: !d.isOn } : d))
    );
  };

  const updateDeviceValue = (id: string, value: number) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, value } : d))
    );
  };

  const updateDeviceColor = (id: string, color: string) => {
    setDevices((prev) =>
      prev.map((d) => (d.id === id ? { ...d, color } : d))
    );
  };

  const stats = {
    temperature: 24,
    humidity: 45,
    powerUsage: 1250, // Watts
  };

  return (
    <HomeContext.Provider
      value={{ devices, toggleDevice, updateDeviceValue, updateDeviceColor, stats }}
    >
      {children}
    </HomeContext.Provider>
  );
}

export function useHome() {
  const context = useContext(HomeContext);
  if (context === undefined) {
    throw new Error("useHome must be used within a HomeProvider");
  }
  return context;
}
