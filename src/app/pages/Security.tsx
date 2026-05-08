import React from "react";
import { useHome } from "../context/HomeContext";
import { Toggle } from "../components/Toggle";
import { ShieldCheck, ShieldAlert, Camera, Lock } from "lucide-react";
import { ImageWithFallback } from "../components/figma/ImageWithFallback";
import { motion } from "motion/react";

const cameras = [
  {
    id: "cam1",
    name: "Tiykarg'ı esik",
    image: "https://images.unsplash.com/photo-1759693726718-10912942c0fb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcm9udCUyMGRvb3IlMjBzZWN1cml0eSUyMGNhbWVyYSUyMHZpZXd8ZW58MXx8fHwxNzc4MjI5ODU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    status: "Live"
  },
  {
    id: "cam2",
    name: "Miymanxana",
    image: "https://images.unsplash.com/photo-1769063238167-d00e112147c0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBsaXZpbmclMjByb29tJTIwY2FtZXJhJTIwdmlld3xlbnwxfHx8fDE3NzgyMjk4NTR8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    status: "Live"
  },
  {
    id: "cam3",
    name: "Baxsha",
    image: "https://images.unsplash.com/photo-1694402315784-868e6bfb8aeb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxiYWNreWFyZCUyMGdhcmRlbiUyMGRheXRpbWV8ZW58MXx8fHwxNzc4MjI5ODU0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    status: "Motion Detected 2h ago"
  }
];

export function Security() {
  const { devices, toggleDevice } = useHome();
  const locks = devices.filter((d) => d.type === "lock");
  
  const isAllLocked = locks.every(l => l.isOn);

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight mb-2">Qawipsizlik</h2>
          <p className="text-gray-500 dark:text-gray-400">Kameralar hám qulplardı basqarıw.</p>
        </div>
        
        <div className={`flex items-center gap-3 px-5 py-3 rounded-full ${isAllLocked ? "bg-green-50 text-green-700 dark:bg-green-500/10 dark:text-green-400" : "bg-red-50 text-red-700 dark:bg-red-500/10 dark:text-red-400"}`}>
          {isAllLocked ? <ShieldCheck size={24} /> : <ShieldAlert size={24} />}
          <span className="font-semibold">{isAllLocked ? "Úy qawipsiz" : "Dıqqat! Qulp ashıq"}</span>
        </div>
      </div>

      {/* Locks */}
      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Lock size={20} /> Aqıllı Qulplar (Smart Locks)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {locks.map((lock) => (
            <div key={lock.id} className="bg-white dark:bg-gray-900 p-6 rounded-3xl flex items-center justify-between shadow-sm border border-gray-100 dark:border-gray-800">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${lock.isOn ? "bg-green-100 text-green-600 dark:bg-green-500/20 dark:text-green-400" : "bg-red-100 text-red-600 dark:bg-red-500/20 dark:text-red-400"}`}>
                  <Lock size={24} className={lock.isOn ? "" : "animate-pulse"} />
                </div>
                <div>
                  <h4 className="font-bold">{lock.name}</h4>
                  <p className="text-sm text-gray-500">{lock.isOn ? "Qulplanǵan" : "Ashıq"}</p>
                </div>
              </div>
              <Toggle checked={lock.isOn} onChange={() => toggleDevice(lock.id)} />
            </div>
          ))}
        </div>
      </div>

      {/* Cameras */}
      <div>
        <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
          <Camera size={20} /> Kameralar
        </h3>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {cameras.map((cam) => (
            <div key={cam.id} className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800 flex flex-col">
              <div className="relative aspect-video bg-gray-200 dark:bg-gray-800">
                <ImageWithFallback src={cam.image} alt={cam.name} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-black/50 backdrop-blur-md text-white px-3 py-1 rounded-full text-xs font-medium flex items-center gap-2">
                  {cam.status === "Live" && <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />}
                  {cam.status}
                </div>
              </div>
              <div className="p-4 flex items-center justify-between">
                <h4 className="font-bold">{cam.name}</h4>
                <button className="px-4 py-2 bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-xl text-sm font-medium transition-colors">
                  To'liq ekran
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
