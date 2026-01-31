
import React from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';
import { MOCK_FLIGHTS } from '../constants';
import { Flight } from '../types';

const FlightCard: React.FC<{ flight: Flight, index: number }> = ({ flight, index }) => {
  const selectFlight = useStore((state) => state.selectFlight);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.6 }}
      whileHover={{ y: -5, scale: 1.02 }}
      className="group bg-slate-900/50 backdrop-blur-xl border border-slate-800/50 p-6 rounded-2xl cursor-pointer hover:border-blue-500/50 transition-all shadow-xl"
      onClick={() => selectFlight(flight)}
    >
      <div className="flex justify-between items-start mb-6">
        <div className="flex items-center gap-3">
          <img src={flight.airlineLogo} alt={flight.airline} className="w-10 h-10 rounded-full" />
          <div>
            <h4 className="font-bold text-slate-100">{flight.airline}</h4>
            <p className="text-xs text-slate-500 uppercase tracking-widest">{flight.id}</p>
          </div>
        </div>
        <span className="bg-blue-500/10 text-blue-400 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-widest">
          {flight.class}
        </span>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="text-center flex-1">
          <div className="text-2xl font-light">{flight.departureTime}</div>
          <div className="text-xs text-slate-500 font-bold tracking-widest">{flight.origin}</div>
        </div>
        
        <div className="flex flex-col items-center flex-1 px-4">
          <span className="text-[10px] text-slate-500 mb-1">{flight.duration}</span>
          <div className="relative w-full h-[1px] bg-slate-800 flex items-center justify-center">
             <div className="absolute w-2 h-2 rounded-full bg-blue-500 left-0"></div>
             <div className="absolute w-2 h-2 rounded-full bg-slate-800 right-0 border border-slate-600"></div>
             <svg className="w-4 h-4 text-blue-500 absolute" fill="currentColor" viewBox="0 0 24 24">
                <path d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"/>
             </svg>
          </div>
          <span className="text-[10px] text-slate-600 mt-1">Non-stop</span>
        </div>

        <div className="text-center flex-1">
          <div className="text-2xl font-light">{flight.arrivalTime}</div>
          <div className="text-xs text-slate-500 font-bold tracking-widest">{flight.destination}</div>
        </div>
      </div>

      <div className="flex justify-between items-center border-t border-slate-800/50 pt-4">
        <div>
          <span className="text-xs text-slate-500">From</span>
          <div className="text-2xl font-bold text-white">${flight.price}</div>
        </div>
        <button className="bg-blue-600 group-hover:bg-blue-500 px-6 py-2 rounded-lg text-sm font-bold transition-colors">
          Select
        </button>
      </div>
    </motion.div>
  );
};

const FlightResults: React.FC = () => {
  const setStep = useStore((state) => state.setStep);

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="w-full h-full pointer-events-auto flex flex-col items-center px-4 py-24 overflow-y-auto"
    >
      <div className="w-full max-w-5xl">
        <div className="flex justify-between items-end mb-12">
          <div>
            <button 
              onClick={() => setStep('SEARCH')}
              className="text-slate-500 text-sm hover:text-blue-400 transition-colors flex items-center gap-2 mb-4"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
              Modify Search
            </button>
            <h2 className="text-4xl font-light">Available Flights</h2>
            <p className="text-slate-500">London (LHR) to New York (JFK) • Dec 01</p>
          </div>
          <div className="flex gap-4">
            <select className="bg-slate-900/50 border border-slate-800 rounded-lg px-4 py-2 text-sm focus:outline-none focus:border-blue-500 transition-all">
              <option>Sort by Price</option>
              <option>Sort by Duration</option>
              <option>Sort by Departure</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {MOCK_FLIGHTS.map((flight, idx) => (
            <FlightCard key={flight.id} flight={flight} index={idx} />
          ))}
        </div>
      </div>
    </motion.div>
  );
};

export default FlightResults;
