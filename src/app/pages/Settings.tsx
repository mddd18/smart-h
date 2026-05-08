import React from "react";
import { User, Bell, Shield, Moon, Globe, LogOut } from "lucide-react";

export function Settings() {
  const settingSections = [
    {
      title: "Esap (Account)",
      items: [
        { icon: User, label: "Profil sazlawları" },
        { icon: Bell, label: "Xabarnamalar" },
        { icon: Shield, label: "Qawipsizlik hám jasırınlıq" },
      ]
    },
    {
      title: "Qosımsha (App)",
      items: [
        { icon: Moon, label: "Qarańǵı rejim (Dark Mode)" },
        { icon: Globe, label: "Til (Language)" },
      ]
    }
  ];

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight mb-2">Sazlawlar</h2>
        <p className="text-gray-500 dark:text-gray-400">Qosımsha parametrlerin hám jeke maǵlıwmatlardı basqarıw.</p>
      </div>

      <div className="space-y-6">
        {settingSections.map((section, idx) => (
          <div key={idx}>
            <h3 className="text-lg font-bold mb-4 text-gray-900 dark:text-white">{section.title}</h3>
            <div className="bg-white dark:bg-gray-900 rounded-3xl overflow-hidden shadow-sm border border-gray-100 dark:border-gray-800">
              {section.items.map((item, itemIdx) => (
                <button 
                  key={itemIdx} 
                  className={`w-full flex items-center gap-4 p-4 text-left hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors ${
                    itemIdx !== section.items.length - 1 ? "border-b border-gray-100 dark:border-gray-800" : ""
                  }`}
                >
                  <div className="p-2 bg-gray-100 dark:bg-gray-800 rounded-xl text-gray-600 dark:text-gray-400">
                    <item.icon size={20} />
                  </div>
                  <span className="font-medium flex-1">{item.label}</span>
                </button>
              ))}
            </div>
          </div>
        ))}

        <button className="w-full flex items-center justify-center gap-2 p-4 mt-8 bg-red-50 text-red-600 dark:bg-red-500/10 dark:text-red-400 rounded-2xl font-bold hover:bg-red-100 dark:hover:bg-red-500/20 transition-colors">
          <LogOut size={20} />
          Esaptan shıǵıw
        </button>
      </div>
    </div>
  );
}
