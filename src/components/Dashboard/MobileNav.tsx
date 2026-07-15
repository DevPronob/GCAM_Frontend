import React from "react";

export default function MobileNav({ activeTab, setActiveTab }) {
  const items = [
    { key: "dashboard", label: "Home", icon: "📊" },
    { key: "directory", label: "Directory", icon: "👥" },
    { key: "upload", label: "Upload", icon: "📷" },
    { key: "profile", label: "Profile", icon: "👤" },
  ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-3 bg-white/90 backdrop-blur-xl border-t border-slate-200 shadow-lg md:hidden">
      {items.map((item) => (
        <button
          key={item.key}
          onClick={() => setActiveTab(item.key)}
          className={`flex flex-col items-center justify-center transition-colors ${
            activeTab === item.key
              ? "text-teal-600 font-bold"
              : "text-slate-500"
          }`}
        >
          <span className="text-xl">{item.icon}</span>
          <span className="text-[10px] font-medium tracking-tight mt-0.5">
            {item.label}
          </span>
        </button>
      ))}
    </nav>
  );
}
