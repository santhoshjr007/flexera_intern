"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Target, ChevronDown } from "lucide-react";
import CountUp from "react-countup";

type Metric = "Grade 3 Reading" | "Grade 5 Reading" | "Grade 3 Arithmetic" | "Grade 5 Arithmetic" | "Learning Index";

interface StateData {
  name: string;
  value: number;
}

const data: Record<Metric, StateData[]> = {
  "Grade 3 Reading": [
    { name: "Tamil Nadu", value: 10.2 },
    { name: "Madhya Pradesh", value: 17.6 },
    { name: "Jharkhand", value: 18.8 },
    { name: "Assam", value: 19.9 },
    { name: "Bihar", value: 23.5 },
  ],
  "Grade 5 Reading": [
    { name: "Jharkhand", value: 34.4 },
    { name: "Assam", value: 40.1 },
    { name: "Tamil Nadu", value: 40.7 },
    { name: "Bihar", value: 41.3 },
    { name: "Madhya Pradesh", value: 41.6 },
  ],
  "Grade 5 Arithmetic": [
    { name: "Assam", value: 17.8 },
    { name: "Jharkhand", value: 19.0 },
    { name: "Madhya Pradesh", value: 19.8 },
    { name: "Tamil Nadu", value: 25.4 },
    { name: "Bihar", value: 29.9 },
  ],
  "Grade 3 Arithmetic": [
    { name: "Madhya Pradesh", value: 13.9 },
    { name: "Jharkhand", value: 22.5 },
    { name: "Tamil Nadu", value: 26.0 },
    { name: "Bihar", value: 28.4 },
    { name: "Assam", value: 29.7 },
  ],
  "Learning Index": [
    { name: "Madhya Pradesh", value: 23.2 },
    { name: "Jharkhand", value: 23.7 },
    { name: "Tamil Nadu", value: 25.6 },
    { name: "Assam", value: 26.9 },
    { name: "Bihar", value: 30.8 },
  ]
};

const getPriorityDetails = (value: number) => {
  if (value < 20) {
    return { label: "CRITICAL", badgeColor: "bg-rose-500/10 text-rose-600 border-rose-500/20", indicator: "bg-rose-500", barColor: "bg-gradient-to-r from-rose-500 to-rose-400" };
  }
  if (value <= 30) {
    return { label: "WARNING", badgeColor: "bg-amber-500/10 text-amber-600 border-amber-500/20", indicator: "bg-amber-500", barColor: "bg-gradient-to-r from-amber-500 to-amber-400" };
  }
  return { label: "MONITOR", badgeColor: "bg-emerald-500/10 text-emerald-600 border-emerald-500/20", indicator: "bg-emerald-500", barColor: "bg-gradient-to-r from-emerald-500 to-emerald-400" };
};

export default function PriorityQueue() {
  const [metric, setMetric] = useState<Metric>("Grade 3 Reading");
  const currentData = data[metric];
  const targetValue = 50; // Hardcoded requirement

  return (
    <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60 overflow-hidden mt-8">
      {/* Header Area */}
      <div className="bg-[#1e3a5f] p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />
        
        <div className="relative z-10 w-full flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
              <Target size={22} className="text-amber-400" />
              Priority Action Queue (Rule-Based)
            </h2>
            <p className="text-sm text-slate-300 mt-1">Intervention required for districts below {targetValue}% target threshold.</p>
          </div>
          
          <div className="relative w-full sm:w-auto min-w-[220px]">
            <select
              value={metric}
              onChange={(e) => setMetric(e.target.value as Metric)}
              className="w-full appearance-none bg-white/10 hover:bg-white/15 border border-white/20 text-white text-sm font-medium rounded-xl focus:ring-2 focus:ring-amber-400/50 focus:border-amber-400 p-3 pr-10 shadow-inner outline-none transition-all cursor-pointer backdrop-blur-md"
            >
              {Object.keys(data).map((key) => (
                <option key={key} value={key} className="text-slate-800 bg-white">
                  {key}
                </option>
              ))}
            </select>
            <ChevronDown size={16} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/70 pointer-events-none" />
          </div>
        </div>
      </div>

      {/* Queue Body */}
      <div className="p-4 sm:p-6 bg-slate-50/50 min-h-[460px]">
        <div className="flex flex-col gap-3">
          <AnimatePresence mode="wait">
            {currentData.map((state, index) => {
              const details = getPriorityDetails(state.value);
              const progressPercentage = Math.min((state.value / targetValue) * 100, 100);
              
              return (
                <motion.div
                  key={`${metric}-${state.name}`} // Re-mount triggering animation when changed
                  initial={{ opacity: 0, y: 15, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98, transition: { duration: 0.1 } }}
                  transition={{ duration: 0.4, delay: index * 0.08, ease: "easeOut" }}
                  className="bg-white rounded-xl p-4 sm:p-5 border border-slate-100 shadow-sm hover:shadow-lg transition-all duration-300 group hover:-translate-y-0.5 relative overflow-hidden"
                >
                  <div className="flex flex-col sm:flex-row gap-4 sm:items-center justify-between">
                    
                    <div className="flex items-center gap-4 sm:w-1/3">
                      <div className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-400 font-bold text-lg group-hover:bg-[#1e3a5f] group-hover:text-white transition-colors">
                        {index + 1}
                      </div>
                      <p className="font-bold text-slate-800 text-lg tracking-tight">{state.name}</p>
                    </div>

                    <div className="flex-1 px-0 sm:px-6 order-last sm:order-none">
                      <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
                        <span>Current</span>
                        <span>Target {targetValue}%</span>
                      </div>
                      <div className="h-2.5 w-full bg-slate-100 rounded-full overflow-hidden flex shadow-inner">
                        <motion.div 
                          className={`h-full ${details.barColor} rounded-full`}
                          initial={{ width: 0 }}
                          animate={{ width: `${progressPercentage}%` }}
                          transition={{ duration: 1, delay: index * 0.1 + 0.3, ease: "circOut" }}
                        />
                      </div>
                    </div>

                    <div className="flex items-center justify-between sm:justify-end gap-5 sm:w-1/3">
                      <div className="flex flex-col items-end">
                        <span className="text-2xl font-bold text-slate-900 font-mono tracking-tighter">
                          <CountUp start={0} end={state.value} decimals={1} duration={1.5} delay={index * 0.1}/>%
                        </span>
                      </div>
                      
                      <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${details.badgeColor} text-xs font-bold border shadow-sm w-[100px] justify-center`}>
                        {details.label === "CRITICAL" && (
                          <span className={`w-2 h-2 rounded-full ${details.indicator} animate-ping absolute opacity-75`} />
                        )}
                        <span className={`w-2 h-2 rounded-full ${details.indicator} relative z-10`} />
                        {details.label}
                      </div>
                    </div>
                    
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
