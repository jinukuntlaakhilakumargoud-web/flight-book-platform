
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useStore } from '../store';

const Checkout: React.FC = () => {
  const setStep = useStore((state) => state.setStep);
  const selection = useStore((state) => state.selection);
  const [processing, setProcessing] = useState(false);

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setProcessing(true);
    setTimeout(() => {
      setProcessing(false);
      setStep('CONFIRMATION');
    }, 2500);
  };

  const total = (selection.flight?.price || 0) + (selection.seat?.price || 0);

  return (
    <motion.div 
      initial={{ opacity: 0, y: 50 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -50 }}
      className="w-full h-full pointer-events-auto flex items-center justify-center px-4"
    >
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-8 bg-slate-900/60 backdrop-blur-3xl border border-slate-800/50 p-8 rounded-[2rem] shadow-2xl">
        
        {/* Left: Passenger & Payment Details */}
        <div className="space-y-6">
          <h2 className="text-3xl font-light">Complete Booking</h2>
          
          <form onSubmit={handlePay} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2">
                <label className="block text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Full Name</label>
                <input type="text" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/50 outline-none" />
              </div>
              <div className="col-span-2">
                <label className="block text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Email Address</label>
                <input type="email" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/50 outline-none" />
              </div>
              <div className="col-span-2 mt-4 pt-4 border-t border-slate-800">
                <label className="block text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Card Number</label>
                <div className="relative">
                   <input type="text" placeholder="XXXX XXXX XXXX XXXX" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/50 outline-none" />
                   <div className="absolute right-4 top-1/2 -translate-y-1/2 flex gap-1 opacity-50">
                      <div className="w-6 h-4 bg-slate-600 rounded"></div>
                      <div className="w-6 h-4 bg-slate-600 rounded"></div>
                   </div>
                </div>
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">Expiry</label>
                <input type="text" placeholder="MM/YY" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/50 outline-none" />
              </div>
              <div>
                <label className="block text-xs uppercase tracking-widest text-slate-500 font-bold mb-2">CVC</label>
                <input type="text" placeholder="123" required className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-500/50 outline-none" />
              </div>
            </div>

            <button 
              type="submit"
              disabled={processing}
              className="w-full py-4 bg-blue-600 text-white rounded-xl font-bold hover:bg-blue-500 transition-all shadow-lg shadow-blue-600/30 flex items-center justify-center gap-3"
            >
              {processing ? (
                <span className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
              ) : `Pay $${total}`}
            </button>
          </form>
          <p className="text-[10px] text-slate-600 text-center uppercase tracking-widest">Secure 256-bit encrypted payment</p>
        </div>

        {/* Right: Summary */}
        <div className="bg-slate-950/50 border border-slate-800 rounded-2xl p-6 h-fit">
          <h3 className="text-xl font-light mb-6">Booking Summary</h3>
          <div className="space-y-4">
            <div className="flex justify-between items-start">
               <div>
                  <div className="font-bold text-white">{selection.flight?.airline}</div>
                  <div className="text-xs text-slate-500">{selection.flight?.origin} → {selection.flight?.destination}</div>
               </div>
               <div className="text-white">${selection.flight?.price}</div>
            </div>
            
            <div className="flex justify-between items-start">
               <div>
                  <div className="font-bold text-white">Seat {selection.seat?.row}{selection.seat?.label}</div>
                  <div className="text-xs text-slate-500">{selection.seat?.class} Upgrade</div>
               </div>
               <div className="text-white">${selection.seat?.price}</div>
            </div>

            <div className="h-[1px] bg-slate-800 my-4"></div>

            <div className="flex justify-between items-center text-lg">
               <span className="text-slate-400">Total</span>
               <span className="font-bold text-blue-400 text-2xl">${total}</span>
            </div>

            <div className="pt-6">
              <div className="p-4 bg-blue-500/5 border border-blue-500/20 rounded-xl">
                 <div className="text-xs text-blue-400 font-bold uppercase mb-1">Flexibility Policy</div>
                 <p className="text-xs text-slate-500">Free cancellation within 24 hours of booking. Changes allowed with $50 fee.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
};

export default Checkout;
