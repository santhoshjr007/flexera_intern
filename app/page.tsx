"use client";

import { motion } from "framer-motion";
import PriorityQueue from "@/components/PriorityQueue";
import MetricsGrid from "@/components/MetricsGrid";
import InsightsGrid from "@/components/InsightsGrid";
import InterventionTracker from "@/components/InterventionTracker";

export default function Dashboard() {
  return (
    <motion.main 
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex-1 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pt-20 lg:pt-8"
    >
      
      {/* Hero Section */}
      <div id="overview-section" className="relative bg-gradient-to-br from-[#0f172a] via-[#1e3a5f] to-[#1e3a5f]/90 rounded-3xl p-6 sm:p-10 shadow-2xl overflow-hidden group">
        <div className="absolute top-0 right-0 w-[40rem] h-[40rem] bg-indigo-500/10 rounded-full blur-3xl -mr-[20rem] -mt-[20rem] pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-[30rem] h-[30rem] bg-emerald-500/10 rounded-full blur-3xl -ml-[15rem] -mb-[15rem] pointer-events-none" />
        
        <div className="relative z-10 max-w-3xl">
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/10 border border-white/20 text-white/90 text-xs font-bold uppercase tracking-wider mb-6 group-hover:bg-white/20 transition-colors cursor-default"
          >
            <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse" />
            Education Bridge | Data to Action for DEOs
          </motion.div>
          
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black text-white tracking-tight mb-6 leading-tight">
            Shiksha <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 to-cyan-300">Setu</span>
          </h1>
          
          <p className="text-slate-200 text-lg sm:text-xl leading-relaxed max-w-2xl font-light">
            District Education Officers in Bihar, Tamil Nadu, and Madhya Pradesh receive ASER reports every 1-2 years showing that 
            <strong className="text-white font-bold bg-rose-500/20 px-2 py-0.5 rounded ml-1 mr-1 border border-rose-500/30">only 10-23%</strong> 
            of Grade 3 students can read at standard level. Identifying which schools are failing is your first step.
          </p>
        </div>
      </div>

      <MetricsGrid />
      <PriorityQueue />

      {/* Priority Logic Card */}
      <div className="mt-6 mb-10 bg-blue-50 border-l-4 border-amber-500 rounded-xl p-5 shadow-sm relative overflow-hidden">
        <h3 className="text-blue-900 font-bold text-lg mb-3">How Priority is Calculated</h3>
        <ul className="space-y-2 text-sm text-blue-800 font-medium mb-4">
          <li className="flex gap-2"><strong className="w-20 text-rose-600">CRITICAL</strong> <span>= below 20%</span></li>
          <li className="flex gap-2"><strong className="w-20 text-amber-600">WARNING</strong> <span>= 20-30%</span></li>
          <li className="flex gap-2"><strong className="w-20 text-emerald-600">MONITOR</strong> <span>= above 30%</span></li>
        </ul>

      </div>
      <div id="analytics-section">
        <InsightsGrid />
      </div>
      <div id="interventions-section">
        <InterventionTracker />
      </div>
      
      {/* Footer Disclaimer */}
      <div className="mt-16 mb-8 text-center sm:text-left text-sm font-medium text-slate-500 p-4 bg-slate-100 rounded-xl border border-slate-200">
        ⚠️ Data: ASER 2021-2024 reports. 2025 projected flat from 2024. 2022-2023 arithmetic data has gaps. ASER data is biennial — this product would use monthly school tests as leading indicators.
      </div>
      
    </motion.main>
  );
}
