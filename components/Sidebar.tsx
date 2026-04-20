"use client";

import { useState } from "react";
import { Menu, X, LayoutDashboard, Target, Activity } from "lucide-react";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("Overview");

  const navItems = [
    { icon: LayoutDashboard, label: "Overview", id: "overview-section" },
    { icon: Activity, label: "Analytics", id: "analytics-section" },
    { icon: Target, label: "Interventions", id: "interventions-section" },
  ];

  const handleNavClick = (label: string, id: string) => {
    setActiveTab(label);
    setIsOpen(false); // Close on mobile if open
    const element = document.getElementById(id);
    if (element) {
      // Small offset for fixed header if needed, else smooth scroll
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-[#0f172a] text-white rounded-lg shadow-md"
      >
        {isOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-slate-900/50 backdrop-blur-sm z-40"
          onClick={() => setIsOpen(false)}
        />
      )}

      <aside className={`fixed inset-y-0 left-0 bg-[#0f172a] text-slate-300 w-64 z-40 transform transition-transform duration-300 ease-in-out lg:translate-x-0 ${isOpen ? 'translate-x-0' : '-translate-x-full'} flex flex-col shadow-2xl`}>
        
        <div className="h-20 flex items-center px-6 border-b border-white/10 shrink-0">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center text-white shadow-[0_0_15px_rgba(59,130,246,0.5)]">
              <span className="font-bold text-lg leading-none">S</span>
            </div>
            <span className="font-bold text-white tracking-wide text-lg">Shiksha Setu</span>
          </div>
        </div>

        <div className="px-6 py-6 mb-2">
          <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2">My District</div>
          <div className="flex items-center gap-3 bg-white/5 p-3 rounded-xl border border-white/5 backdrop-blur-sm">
            <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full shrink-0" />
            <div className="overflow-hidden">
              <p className="text-sm font-medium text-white truncate">Dr. S. Kumar</p>
              <p className="text-xs text-slate-400 truncate">DEO - Central Zone</p>
            </div>
          </div>
        </div>

        <nav className="flex-1 px-4 space-y-1">
          {navItems.map((item, idx) => {
            const isActive = activeTab === item.label;
            return (
              <button 
                key={idx}
                onClick={() => handleNavClick(item.label, item.id)}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 group ${
                  isActive 
                    ? "bg-blue-500/10 text-blue-400 font-medium" 
                    : "hover:bg-white/5 hover:text-white"
                }`}
              >
                <item.icon size={18} className={isActive ? "text-blue-400" : "text-slate-500 group-hover:text-slate-300 transition-colors"} />
                <span>{item.label}</span>
                {isActive && <div className="ml-auto w-1.5 h-1.5 rounded-full bg-blue-500 shadow-[0_0_8px_rgba(59,130,246,0.8)]" />}
              </button>
            );
          })}
        </nav>

        {/* Removed non-functional nav items down here */}
      </aside>
    </>
  );
}
