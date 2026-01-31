
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';

const FlightSearch: React.FC = () => {
  const setStep = useStore((state) => state.setStep);
  const [loading, setLoading] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setStep('RESULTS');
    }, 1500);
  };

  return (
    <motion.div 
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      className="flex items-center justify-start w-full h-full pointer-events-auto pl-8 md:pl-24"
    >
      <div className="w-full max-w-lg bg-slate-900/40 backdrop-blur-2xl border border-slate-800/50 p-8 rounded-3xl shadow-2xl">
        <div className="mb-8">
          <h2 className="text-3xl font-light mb-2">Where to next?</h2>
          <p className="text-slate-400 text-sm">Enter your departure and destination.</p>
        </div>

        <form onSubmit={handleSearch} className="space-y-6">
          <div className="space-y-4">
            <div className="relative">
              <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">From</label>
              <input 
                type="text" 
                defaultValue="London (LHR)"
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                placeholder="Origin City or Airport"
                required
              />
            </div>
            
            <div className="relative">
              <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">To</label>
              <input 
                type="text" 
                defaultValue="New York (JFK)"
                className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                placeholder="Destination City or Airport"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">Date</label>
                <input 
                  type="date" 
                  defaultValue="2024-12-01"
                  className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all"
                  required
                />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-500 mb-2 font-bold">Travelers</label>
                <select className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500/50 transition-all">
                  <option>1 Adult</option>
                  <option>2 Adults</option>
                  <option>Family</option>
                </select>
              </div>
            </div>
          </div>

          <button 
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/20 disabled:opacity-50 flex items-center justify-center gap-3"
          >
            {loading ? (
              <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
            ) : (
              <>
                Search Flights
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </>
            )}
          </button>
        </form>
      </div>
    </motion.div>
  );
};

export default FlightSearch;
