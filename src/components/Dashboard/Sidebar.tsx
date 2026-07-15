import React from "react";

export default function Sidebar({ activeTab, setActiveTab, userName }: any) {
  const menuItems = [
    { key: "dashboard", label: "Dashboard", icon: "📊" },
    { key: "profile", label: "Profile", icon: "👤" },
    { key: "directory", label: "Directory", icon: "👥" },
    { key: "upload", label: "Gallery Upload", icon: "📷" },
    { key: "transactions", label: "Transactions", icon: "⏳" },
  ];

  return (
    <aside className="hidden lg:block lg:col-span-3 space-y-2">
      <div className="p-4 bg-[#064e3b]/10 rounded-xl mb-6">
        <h2 className="text-xl font-extrabold text-[#064e3b] mb-1">
          Welcome back,
        </h2>
        <p className="text-sm text-[#404944] font-semibold tracking-wide">
          {userName}
        </p>
      </div>
      <nav className="space-y-1">
        {menuItems.map((item) => (
          <button
            key={item.key}
            onClick={() => setActiveTab(item.key)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-semibold transition-all ${
              activeTab === item.key
                ? "text-teal-600 bg-[#86f2e4]/20 shadow-sm"
                : "text-[#404944] hover:bg-[#eaedff]"
            }`}
          >
            <span>{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>
    </aside>
  );
}
