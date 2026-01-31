
import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';

const Hero: React.FC = () => {
  const setStep = useStore((state) => state.setStep);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center w-full h-full pointer-events-auto text-center px-4"
    >
      <div className="max-w-4xl space-y-8">
        <motion.span 
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.6 }}
          transition={{ delay: 0.5 }}
          className="uppercase tracking-[0.5em] text-xs font-semibold text-blue-400"
        >
          Redefining Modern Aviation
        </motion.span>
        
        <h1 className="text-6xl md:text-8xl font-light tracking-tight leading-tight">
          Journey Above <br /> 
          <span className="font-bold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-indigo-600">
            The Horizon.
          </span>
        </h1>
        
        <p className="text-slate-400 text-lg md:text-xl max-w-2xl mx-auto font-light leading-relaxed">
          Experience travel curated for the modern explorer. Cinematic comfort meets 
          effortless technology.
        </p>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-8">
          <button 
            onClick={() => setStep('SEARCH')}
            className="px-10 py-4 bg-white text-slate-950 rounded-full font-semibold text-lg hover:bg-blue-50 transition-all hover:scale-105 active:scale-95 shadow-2xl shadow-white/10"
          >
            Find a Flight
          </button>
          <button className="px-10 py-4 bg-slate-900/50 backdrop-blur-md border border-slate-700/50 rounded-full font-semibold text-lg hover:bg-slate-800 transition-all">
            Our Experience
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 flex flex-col items-center gap-2">
        <div className="w-[1px] h-12 bg-gradient-to-b from-blue-500 to-transparent"></div>
        <span className="text-[10px] uppercase tracking-widest text-slate-500">Scroll to Explore</span>
      </div>
    </motion.div>
  );
};

export default Hero;
