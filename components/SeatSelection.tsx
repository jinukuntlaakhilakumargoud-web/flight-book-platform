
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { MOCK_SEATS } from '../constants';
import { Seat } from '../types';

const SeatSelection: React.FC = () => {
  const setStep = useStore((state) => state.setStep);
  const selectSeat = useStore((state) => state.selectSeat);
  const selectedFlight = useStore((state) => state.selection.flight);
  const [hoveredSeat, setHoveredSeat] = useState<Seat | null>(null);

  return (
    <motion.div 
      initial={{ opacity: 0, scale: 1.1 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      className="w-full h-full pointer-events-auto flex flex-col md:flex-row items-center justify-center gap-12 p-8"
    >
      {/* Left Info Panel */}
      <div className="w-full max-w-sm bg-slate-900/60 backdrop-blur-2xl border border-slate-800/50 p-8 rounded-3xl">
        <button 
          onClick={() => setStep('RESULTS')}
          className="text-slate-500 text-xs uppercase tracking-widest font-bold mb-6 hover:text-blue-400"
        >
          Back to results
        </button>
        <h2 className="text-3xl font-light mb-4">Select your seat</h2>
        <div className="space-y-4 mb-8">
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-slate-700"></div>
            <span className="text-sm text-slate-400">Available</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-slate-800 border border-slate-700 opacity-30"></div>
            <span className="text-sm text-slate-400">Occupied</span>
          </div>
          <div className="flex items-center gap-3">
            <div className="w-4 h-4 rounded bg-blue-500 shadow-lg shadow-blue-500/50"></div>
            <span className="text-sm text-slate-400">Selected</span>
          </div>
        </div>

        <div className="p-4 bg-slate-800/30 rounded-2xl border border-slate-700/30">
          <div className="text-xs text-slate-500 uppercase font-bold mb-1">Hovered Seat</div>
          <div className="text-xl font-light text-white">
            {hoveredSeat ? `${hoveredSeat.row}${hoveredSeat.label}` : 'None'}
          </div>
          <div className="text-sm text-blue-400 font-bold mt-2">
            {hoveredSeat ? `+$${hoveredSeat.price}` : '--'}
          </div>
        </div>
      </div>

      {/* Cabin Visualizer */}
      <div className="relative flex flex-col items-center">
        <div className="absolute -top-12 text-slate-700 text-[100px] font-black opacity-10 select-none uppercase">CABIN</div>
        
        <div className="bg-slate-900/40 border border-slate-800/50 p-10 rounded-[4rem] flex flex-col items-center gap-6 shadow-2xl overflow-hidden">
          <div className="w-full h-1 bg-slate-800 rounded-full mb-4 opacity-30"></div>
          
          <div className="grid grid-cols-4 gap-4">
            {MOCK_SEATS.map((seat) => (
              <motion.button
                key={seat.id}
                whileHover={!seat.isOccupied ? { scale: 1.1, y: -2 } : {}}
                whileTap={!seat.isOccupied ? { scale: 0.95 } : {}}
                onMouseEnter={() => setHoveredSeat(seat)}
                onMouseLeave={() => setHoveredSeat(null)}
                onClick={() => !seat.isOccupied && selectSeat(seat)}
                disabled={seat.isOccupied}
                className={`
                  w-12 h-14 rounded-xl border-2 transition-all flex items-center justify-center font-bold text-xs
                  ${seat.isOccupied 
                    ? 'bg-slate-800 border-slate-700 opacity-20 cursor-not-allowed' 
                    : 'bg-slate-700 border-slate-600 hover:border-blue-400/50 hover:bg-slate-600'
                  }
                `}
              >
                {seat.row}{seat.label}
              </motion.button>
            ))}
          </div>

          <div className="w-full h-1 bg-slate-800 rounded-full mt-4 opacity-30"></div>
        </div>
      </div>
    </motion.div>
  );
};

export default SeatSelection;
