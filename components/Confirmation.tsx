
import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import confetti from 'https://cdn.skypack.dev/canvas-confetti';

const Confirmation: React.FC = () => {
  const selection = useStore((state) => state.selection);
  const reset = useStore((state) => state.reset);

  useEffect(() => {
    confetti({
      particleCount: 150,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#3b82f6', '#1e40af', '#ffffff']
    });
  }, []);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className="w-full h-full pointer-events-auto flex items-center justify-center p-4"
    >
      <div className="max-w-md w-full bg-slate-900/60 backdrop-blur-3xl border border-slate-800/50 p-10 rounded-[2.5rem] text-center shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-blue-500 to-indigo-600"></div>
        
        <div className="w-20 h-20 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-8">
           <svg className="w-10 h-10 text-blue-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
           </svg>
        </div>

        <h2 className="text-4xl font-light mb-4">You're all set!</h2>
        <p className="text-slate-400 mb-8">
          Your flight <span className="text-white font-bold">{selection.flight?.id}</span> to 
          <span className="text-white font-bold"> {selection.flight?.destination}</span> is confirmed. 
          Check your email for the digital boarding pass.
        </p>

        <div className="bg-slate-950/50 rounded-2xl p-6 mb-8 border border-slate-800">
           <div className="flex justify-between items-center mb-4">
              <span className="text-xs text-slate-500 uppercase font-bold">Seat</span>
              <span className="text-xl font-light text-white">{selection.seat?.row}{selection.seat?.label}</span>
           </div>
           <div className="flex justify-between items-center mb-4">
              <span className="text-xs text-slate-500 uppercase font-bold">Boarding</span>
              <span className="text-xl font-light text-white">09:50 AM</span>
           </div>
           <div className="flex justify-between items-center">
              <span className="text-xs text-slate-500 uppercase font-bold">Gate</span>
              <span className="text-xl font-light text-white">B-12</span>
           </div>
        </div>

        <div className="space-y-4">
          <button className="w-full py-4 bg-white text-slate-950 rounded-xl font-bold hover:bg-slate-100 transition-all">
            Add to Apple Wallet
          </button>
          <button 
            onClick={reset}
            className="w-full py-4 bg-slate-800/50 text-slate-300 rounded-xl font-bold hover:bg-slate-800 transition-all"
          >
            Back to Home
          </button>
        </div>
      </div>
    </motion.div>
  );
};

export default Confirmation;
