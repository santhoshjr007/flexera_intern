"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Maximize2, X, TrendingDown, Target, LineChart, Users } from "lucide-react";

export default function InsightsGrid() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);

  const insights = [
    {
      src: "/trend_analysis.png",
      title: "National Trend Projection",
      description: "📉 Learning Index stalled post-2022 despite enrollment recovery.",
      icon: TrendingDown,
      color: "text-blue-500",
      bg: "bg-blue-50"
    },
    {
      src: "/learning_gap.png",
      title: "Class Progression Drop-off",
      description: "⚠️ Math comprehension drops 24pp between Std 3 and Std 5.",
      icon: Target,
      color: "text-rose-500",
      bg: "bg-rose-50"
    },
    {
      src: "/state_comparison.png",
      title: "State Cohort Analysis",
      description: "📊 Bottom 10 states lag national average by >15% consistently.",
      icon: LineChart,
      color: "text-amber-500",
      bg: "bg-amber-50"
    },
    {
      src: "/inequality_analysis.png",
      title: "Demographic Inequality",
      description: "👥 High reliance on govt schools correlates heavily with lower learning index.",
      icon: Users,
      color: "text-emerald-500",
      bg: "bg-emerald-50"
    }
  ];

  return (
    <>
      <div className="mt-12">
        <div className="flex items-center gap-2 mb-6">
           <h2 className="text-2xl font-bold text-[#0f172a] tracking-tight">📊 Strategic Insights <span className="text-slate-500 font-medium text-lg">(ASER 2021-2024)</span></h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {insights.map((item, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="bg-white rounded-2xl shadow-[0_4px_20px_-4px_rgba(0,0,0,0.05)] border border-slate-200/60 overflow-hidden flex flex-col group hover:shadow-xl hover:-translate-y-1 transition-all duration-300 relative"
            >
              <div className="p-5 border-b border-slate-100 flex items-start gap-4">
                <div className={`p-3 rounded-xl ${item.bg} ${item.color} shrink-0`}>
                  <item.icon size={20} />
                </div>
                <div>
                  <h3 className="font-bold text-slate-800 text-lg">{item.title}</h3>
                  <p className="text-sm font-medium text-slate-500 mt-1">{item.description}</p>
                </div>
              </div>
              <div 
                className="relative bg-slate-100 p-4 flex-1 flex items-center justify-center cursor-zoom-in overflow-hidden"
                onClick={() => setSelectedImage(idx)}
              >
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/5 transition-colors z-10 flex items-center justify-center">
                  <div className="opacity-0 group-hover:opacity-100 transform translate-y-4 group-hover:translate-y-0 transition-all bg-white text-slate-800 px-4 py-2 rounded-full font-semibold shadow-lg flex items-center gap-2 text-sm">
                    <Maximize2 size={16} /> Enlarge Insight
                  </div>
                </div>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={item.src} 
                  alt={item.title}
                  className="max-w-full h-auto rounded-lg shadow-sm border border-slate-200 group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                  loading="lazy"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Lightbox Modal */}
      <AnimatePresence>
        {selectedImage !== null && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-8 bg-slate-900/90 backdrop-blur-md"
            onClick={() => setSelectedImage(null)}
          >
            <motion.button 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="absolute top-6 right-6 p-3 bg-white/10 hover:bg-white/20 border border-white/20 text-white rounded-full backdrop-blur-md transition-colors"
              onClick={() => setSelectedImage(null)}
            >
              <X size={24} />
            </motion.button>
            
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative max-w-6xl w-full max-h-[90vh] bg-white rounded-2xl overflow-hidden shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-slate-100 flex items-center gap-4 bg-slate-50">
                <div className={`p-2 rounded-lg ${insights[selectedImage].bg} ${insights[selectedImage].color} shrink-0`}>
                  {(() => { const Icon = insights[selectedImage].icon; return <Icon size={24} /> })()}
                </div>
                <div>
                  <h3 className="text-xl font-bold text-slate-800">{insights[selectedImage].title}</h3>
                  <p className="text-sm font-medium text-slate-600">{insights[selectedImage].description}</p>
                </div>
              </div>
              <div className="p-4 bg-slate-100 h-[calc(90vh-90px)] overflow-auto flex items-center justify-center">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img 
                  src={insights[selectedImage].src} 
                  alt={insights[selectedImage].title}
                  className="max-w-full max-h-full object-contain rounded-xl shadow border border-slate-200"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
