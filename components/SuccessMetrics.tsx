"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import CountUp from "react-countup";
import { Info } from "lucide-react";

export default function SuccessMetrics() {
  const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.1 });

  return (
    <div className="mt-16 mb-8" ref={ref}>
      <h2 className="text-xl font-bold text-[#0f172a] mb-6">Program Efficacy Targets</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        
        {/* Metric 1 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" className="stroke-slate-100" strokeWidth="8" fill="none" />
              <motion.circle 
                cx="50" cy="50" r="40" 
                className="stroke-emerald-500 line-cap-round" 
                strokeWidth="8" fill="none"
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: inView ? 251.2 - (251.2 * 0.7) : 251.2 }}
                transition={{ duration: 1.5, ease: "easeOut" }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center">
              <span className="text-3xl font-black text-slate-800 font-mono tracking-tighter">
                {inView && <CountUp end={70} duration={1.5} />}{inView ? '%' : ''}
              </span>
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-600 mt-4 text-center">DEOs log ≥1 intervention per month</p>
        </div>

        {/* Metric 2 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" className="stroke-slate-100" strokeWidth="8" fill="none" />
              <motion.circle 
                cx="50" cy="50" r="40" 
                className="stroke-indigo-500 line-cap-round" 
                strokeWidth="8" fill="none"
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: inView ? 251.2 - (251.2 * 0.9) : 251.2 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex gap-1 items-baseline justify-center text-3xl font-black text-slate-800 font-mono tracking-tighter">
              <span className="text-indigo-500 leading-none">{'>'}</span>
              <span>{inView && <CountUp end={2} duration={1.5} delay={0.2} />}x</span>
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-600 mt-4 text-center">Priority queue opens per week</p>
        </div>

        {/* Metric 3 */}
        <div className="bg-white rounded-2xl shadow-sm border border-slate-200/60 p-6 flex flex-col items-center justify-center relative overflow-hidden group">
          <div className="relative w-32 h-32 flex items-center justify-center">
            <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
              <circle cx="50" cy="50" r="40" className="stroke-slate-100" strokeWidth="8" fill="none" />
              <motion.circle 
                cx="50" cy="50" r="40" 
                className="stroke-amber-500 line-cap-round" 
                strokeWidth="8" fill="none"
                strokeDasharray="251.2"
                initial={{ strokeDashoffset: 251.2 }}
                animate={{ strokeDashoffset: inView ? 251.2 - (251.2 * 0.85) : 251.2 }}
                transition={{ duration: 1.5, ease: "easeOut", delay: 0.4 }}
                strokeLinecap="round"
              />
            </svg>
            <div className="absolute flex flex-col items-center justify-center text-center">
              <span className="text-2xl font-black text-slate-800 font-mono tracking-tighter shrink-0 flex items-center justify-center gap-1">
                4h <span className="text-sm text-slate-400">→</span> {inView && <CountUp end={20} duration={1.5} delay={0.4} />}m
              </span>
            </div>
          </div>
          <p className="text-sm font-semibold text-slate-600 mt-4 text-center">Time to create school visit plan</p>
        </div>

      </div>

      <div className="mt-8 p-4 rounded-xl bg-slate-100 border border-slate-200 flex items-start sm:items-center gap-3">
        <div className="p-2 bg-slate-200 rounded-lg text-slate-500 shrink-0">
          <Info size={16} />
        </div>
        <p className="text-xs sm:text-sm text-slate-500 font-medium">
          <strong className="text-slate-700">Data Model Validation:</strong> Baseline built on 2021-2024 ASER distributions. 2025 is a projected baseline. In production, this dashboard consumes real-time monthly continuous assessment signals rather than biennial survey data.
        </p>
      </div>
    </div>
  );
}
