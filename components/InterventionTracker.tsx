"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ClipboardList, CheckCircle, Clock, Eye, X, Send } from "lucide-react";

type InterventionType = "Structured Pedagogy" | "Teacher Training" | "Parent Engagement" | "Infrastructure" | "Learning Materials";
type StatusType = "Not Started" | "In Progress" | "Completed";

interface LoggedIntervention {
  state: string;
  interventionType: InterventionType;
  date: string;
  status: StatusType;
}

const TARGET_STATES = ["Madhya Pradesh", "Jharkhand", "Tamil Nadu", "Assam", "Bihar"];
const INTERVENTION_OPTIONS: InterventionType[] = ["Structured Pedagogy", "Teacher Training", "Parent Engagement", "Infrastructure", "Learning Materials"];

export default function InterventionTracker() {
  const [interventions, setInterventions] = useState<Record<string, LoggedIntervention>>({});
  const [selectedTypes, setSelectedTypes] = useState<Record<string, InterventionType>>({});
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [toast, setToast] = useState<{ message: string; show: boolean }>({ message: "", show: false });

  // Load from localStorage on mount
  useEffect(() => {
    const loadedData: Record<string, LoggedIntervention> = {};
    const defaultTypes: Record<string, InterventionType> = {};
    
    TARGET_STATES.forEach(state => {
      const key = `interventions_${state}`;
      const saved = localStorage.getItem(key);
      if (saved) {
        loadedData[state] = JSON.parse(saved);
        defaultTypes[state] = loadedData[state].interventionType;
      } else {
        defaultTypes[state] = "Structured Pedagogy";
      }
    });

    setInterventions(loadedData);
    setSelectedTypes(defaultTypes);
  }, []);

  const showToast = (message: string) => {
    setToast({ message, show: true });
    setTimeout(() => setToast({ message: "", show: false }), 3000);
  };

  const handleLogIntervention = (state: string) => {
    const newEntry: LoggedIntervention = {
      state,
      interventionType: selectedTypes[state],
      date: new Date().toISOString(),
      status: "In Progress"
    };

    localStorage.setItem(`interventions_${state}`, JSON.stringify(newEntry));
    setInterventions(prev => ({ ...prev, [state]: newEntry }));
    showToast(`✓ Intervention logged for ${state}`);
  };

  const handleUpdateStatus = (state: string) => {
    const current = interventions[state];
    if (!current) return;

    let nextStatus: StatusType = "In Progress";
    if (current.status === "In Progress") nextStatus = "Completed";
    else if (current.status === "Completed") nextStatus = "Not Started";
    else if (current.status === "Not Started") nextStatus = "In Progress";

    const updatedEntry: LoggedIntervention = { ...current, status: nextStatus };

    if (nextStatus === "Not Started") {
      localStorage.removeItem(`interventions_${state}`);
      const newInterventions = { ...interventions };
      delete newInterventions[state];
      setInterventions(newInterventions);
      showToast(`State reset to Not Started for ${state}`);
    } else {
      localStorage.setItem(`interventions_${state}`, JSON.stringify(updatedEntry));
      setInterventions(prev => ({ ...prev, [state]: updatedEntry }));
      showToast(`Status updated to ${nextStatus}`);
    }
  };

  const allLogged = Object.values(interventions).filter(inv => inv.status !== "Not Started");

  return (
    <>
      <div className="bg-white/80 backdrop-blur-xl rounded-2xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] border border-slate-200/60 overflow-hidden mt-8">
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 to-[#1e3a5f] p-5 sm:p-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="flex px-1 gap-3 items-center">
             <div className="p-2 bg-indigo-500/20 rounded-lg">
               <ClipboardList size={22} className="text-indigo-300" />
             </div>
             <div>
               <h2 className="text-xl font-bold text-white tracking-tight flex items-center gap-2">
                 Interventions 
                 <span className="text-xs font-semibold px-2 py-0.5 rounded-full bg-white/20 text-white/90 border border-white/20 whitespace-nowrap hidden sm:inline-flex">
                   🔬 Demo Feature: Intervention logging UI. Full persistence in v2.
                 </span>
               </h2>
               <p className="text-sm text-slate-300 mt-1">Deploy and track action plans for critical districts.</p>
             </div>
          </div>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="flex items-center gap-2 px-4 py-2 bg-white/10 hover:bg-white/20 text-white text-sm font-semibold rounded-xl border border-white/10 transition-colors backdrop-blur-md"
          >
            <Eye size={16} /> View All Logged
          </button>
        </div>

        {/* Tracker Rows */}
        <div className="p-4 sm:p-6 bg-slate-50/50">
          <div className="flex flex-col gap-3">
            {TARGET_STATES.map((state) => {
              const logged = interventions[state];
              const isLogged = logged !== undefined;

              return (
                <div key={state} className="bg-white rounded-xl p-4 sm:p-5 border border-slate-100 shadow-sm flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  {/* State Name */}
                  <div className="lg:w-1/4">
                    <p className="font-bold text-slate-800 text-lg">{state}</p>
                  </div>

                  {/* Interventions Dropdown */}
                  <div className="lg:w-1/3">
                    <select
                      disabled={isLogged}
                      value={selectedTypes[state]}
                      onChange={(e) => setSelectedTypes(prev => ({ ...prev, [state]: e.target.value as InterventionType }))}
                      className="w-full bg-slate-50 border border-slate-200 text-slate-700 text-sm font-medium rounded-lg focus:ring-2 focus:ring-indigo-500/30 focus:border-indigo-500 p-2.5 outline-none disabled:opacity-60 disabled:cursor-not-allowed transition-colors"
                    >
                      {INTERVENTION_OPTIONS.map(opt => (
                        <option key={opt} value={opt}>{opt}</option>
                      ))}
                    </select>
                  </div>

                  {/* Actions & Status */}
                  <div className="flex items-center justify-between lg:w-5/12 gap-4">
                    <div className="flex-1">
                      {isLogged ? (
                        <div className="flex items-center gap-2 text-sm font-bold">
                          {logged.status === "In Progress" ? (
                             <span className="flex items-center gap-1.5 px-3 py-1 bg-amber-50 text-amber-600 border border-amber-200 rounded-full w-max">
                               <Clock size={14} /> In Progress
                             </span>
                          ) : (
                             <span className="flex items-center gap-1.5 px-3 py-1 bg-emerald-50 text-emerald-600 border border-emerald-200 rounded-full w-max">
                               <CheckCircle size={14} /> Completed
                             </span>
                          )}
                        </div>
                      ) : (
                        <span className="flex items-center gap-1.5 px-3 py-1 bg-slate-100 text-slate-500 border border-slate-200 rounded-full text-sm font-bold w-max">
                          Not Started
                        </span>
                      )}
                    </div>

                    <button
                      onClick={() => isLogged ? handleUpdateStatus(state) : handleLogIntervention(state)}
                      className={`flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-sm font-bold transition-all shadow-sm w-[150px] shrink-0 ${
                        isLogged 
                          ? "bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-300"
                          : "bg-indigo-600 hover:bg-indigo-700 text-white shadow-indigo-500/30"
                      }`}
                    >
                      {isLogged ? "Update Status" : <><Send size={14} /> Log Action</>}
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Toast Notification */}
      <AnimatePresence>
        {toast.show && (
          <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.9 }}
            className="fixed bottom-6 right-6 z-[100] bg-slate-900 text-white px-5 py-3 rounded-xl shadow-2xl font-medium flex items-center gap-3 border border-slate-700"
          >
            <CheckCircle size={18} className="text-emerald-400" />
            {toast.message}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Modal / Dialog */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-[150] flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
              onClick={() => setIsModalOpen(false)}
            />
            
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 10 }}
              className="relative bg-white w-full max-w-3xl rounded-2xl shadow-2xl border border-slate-200 overflow-hidden flex flex-col max-h-[85vh]"
            >
              <div className="flex items-center justify-between p-5 border-b border-slate-100 bg-slate-50">
                <h3 className="text-lg font-bold text-slate-800 flex items-center gap-2">
                  <ClipboardList className="text-indigo-600" /> All Logged Interventions
                </h3>
                <button 
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 bg-slate-200/50 hover:bg-slate-200 text-slate-600 rounded-full transition-colors"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="p-5 overflow-y-auto">
                {allLogged.length > 0 ? (
                  <div className="border border-slate-200 rounded-xl overflow-hidden">
                    <table className="w-full text-left text-sm">
                      <thead className="bg-slate-50 text-slate-500 border-b border-slate-200 font-bold uppercase tracking-wider text-xs">
                        <tr>
                          <th className="px-5 py-4">State</th>
                          <th className="px-5 py-4">Intervention Type</th>
                          <th className="px-5 py-4">Date Logged</th>
                          <th className="px-5 py-4">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-100">
                        {allLogged.map((inv, idx) => (
                          <tr key={idx} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-5 py-4 font-bold text-slate-800">{inv.state}</td>
                            <td className="px-5 py-4 text-slate-600 font-medium">{inv.interventionType}</td>
                            <td className="px-5 py-4 text-slate-500">{new Date(inv.date).toLocaleDateString()}</td>
                            <td className="px-5 py-4">
                              {inv.status === "In Progress" ? (
                                <span className="inline-flex py-1 px-2.5 rounded-full bg-amber-50 text-amber-600 font-bold border border-amber-200 text-xs">In Progress</span>
                              ) : (
                                <span className="inline-flex py-1 px-2.5 rounded-full bg-emerald-50 text-emerald-600 font-bold border border-emerald-200 text-xs">Completed</span>
                              )}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="text-center py-12 px-4 rounded-xl border-2 border-dashed border-slate-200">
                    <ClipboardList size={48} className="mx-auto text-slate-300 mb-3" />
                    <h4 className="text-slate-600 font-bold">No Interventions Found</h4>
                    <p className="text-slate-500 text-sm mt-1">Actions you log will appear here for tracking.</p>
                  </div>
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
