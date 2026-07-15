import React from "react";

export default function Header({ setActiveTab }) {
  return (
    <header className="bg-white/80 sticky top-0 z-40 backdrop-blur-lg border-b border-slate-200/50 shadow-sm">
      <div className="flex justify-between items-center w-full px-6 py-3 max-w-7xl mx-auto">
        <div className="flex items-center gap-8">
          <span
            className="text-xl font-extrabold tracking-tight text-emerald-900 cursor-pointer"
            onClick={() => setActiveTab("dashboard")}
          >
            GCAM Portal
          </span>
          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <a
              className="text-slate-600 hover:text-emerald-900 transition-colors"
              href="#"
            >
              Home
            </a>
            <a
              className="text-slate-600 hover:text-emerald-900 transition-colors"
              href="#"
            >
              About
            </a>
            <a
              className="text-slate-600 hover:text-emerald-900 transition-colors"
              href="#"
            >
              Events
            </a>
            <a
              className="text-slate-600 hover:text-emerald-900 transition-colors"
              href="#"
            >
              Gallery
            </a>
          </nav>
        </div>
        <div className="flex items-center gap-4">
          <button className="px-4 py-2 text-sm font-semibold text-emerald-900 hover:bg-slate-50/50 transition-all rounded-lg">
            Donate
          </button>
          <div
            className="h-8 w-8 rounded-full bg-[#064e3b] flex items-center justify-center text-[#80bea6] font-bold cursor-pointer"
            onClick={() => setActiveTab("profile")}
          >
            A
          </div>
        </div>
      </div>
    </header>
  );
}
