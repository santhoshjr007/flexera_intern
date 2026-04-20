"use client";

import { motion } from "framer-motion";
import { BookOpen, Calculator, AlertTriangle, Activity } from "lucide-react";
import CountUp from "react-countup";

export default function MetricsGrid() {
  const metrics = [
    {
      id: 1,
      title: "Avg Reading (Std 3)",
      value: 23.5,
      isPercentage: true,
      trend: -2.1,
      icon: BookOpen,
      trendColor: "text-rose-500",
      bgColor: "from-blue-500/10 to-transparent",
      iconColor: "text-blue-500",
    },
    {
      id: 2,
      title: "Avg Arithmetic (Std 3)",
      value: 22.1,
      isPercentage: true,
      trend: -1.8,
      icon: Calculator,
      trendColor: "text-rose-500",
      bgColor: "from-indigo-500/10 to-transparent",
      iconColor: "text-indigo-500",
    },
    {
      id: 3,
      title: "Critical Districts",
      value: 18,
      isPercentage: false,
      trend: 3, // positive integer implies increase in critical districts
      trendSuffix: "new",
      icon: AlertTriangle,
      trendColor: "text-rose-500",
      bgColor: "from-amber-500/10 to-transparent",
      iconColor: "text-amber-500",
    },
    {
      id: 4,
      title: "Interventions This Month",
      value: 47,
      isPercentage: false,
      trend: 12, // positive integer
      icon: Activity,
      trendColor: "text-emerald-500",
      bgColor: "from-emerald-500/10 to-transparent",
      iconColor: "text-emerald-500",
    },
  ];

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-8">
      {metrics.map((metric, idx) => (
        <motion.div
          key={metric.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: idx * 0.1 }}
          className="bg-white/80 backdrop-blur-xl rounded-2xl p-5 border border-slate-200/60 shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] hover:shadow-lg hover:-translate-y-1 transition-all duration-300 relative overflow-hidden group"
        >
          {/* Subtle gradient background decoration */}
          <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${metric.bgColor} rounded-bl-full -mr-16 -mt-16 transition-transform group-hover:scale-110`} />

          <div className="flex justify-between items-start mb-4 relative z-10">
            <h3 className="text-sm font-medium text-slate-500">{metric.title}</h3>
            <div className={`p-2 rounded-lg bg-slate-50 ${metric.iconColor} border border-slate-100 shadow-sm`}>
              <metric.icon size={18} />
            </div>
          </div>

          <div className="relative z-10 flex flex-col gap-1">
            <div className="flex items-baseline gap-1">
              <span className="text-3xl font-bold tracking-tight text-[#0f172a] font-mono">
                <CountUp start={0} end={metric.value} duration={2} decimals={metric.isPercentage ? 1 : 0} separator="," />
              </span>
              {metric.isPercentage && <span className="text-xl font-semibold text-slate-400 -ml-1">%</span>}
            </div>
            
            <div className="flex items-center gap-1.5 mt-2">
              <span className={`text-xs font-semibold px-2 py-0.5 rounded-full bg-slate-50 border border-slate-100 ${metric.trendColor} flex items-center gap-0.5`}>
                {metric.trend > 0 ? "↑" : "↓"} {Math.abs(metric.trend)}{metric.isPercentage ? "%" : ""} {metric.trendSuffix || ""}
              </span>
              <span className="text-xs text-slate-400">vs last period</span>
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  );
}
