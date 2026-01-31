
import React, { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Stars, Float, Cloud, Environment, PerspectiveCamera } from '@react-three/drei';
import { AnimatePresence, motion } from 'framer-motion';
import { useStore } from './store';
import Hero from './components/Hero';
import FlightSearch from './components/FlightSearch';
import FlightResults from './components/FlightResults';
import SeatSelection from './components/SeatSelection';
import Checkout from './components/Checkout';
import Confirmation from './components/Confirmation';

const Scene = () => {
  const currentStep = useStore((state) => state.currentStep);
  const [targetPos, setTargetPos] = useState<[number, number, number]>([0, 0, 5]);

  useEffect(() => {
    switch (currentStep) {
      case 'HERO': setTargetPos([0, 0, 8]); break;
      case 'SEARCH': setTargetPos([5, 2, 10]); break;
      case 'RESULTS': setTargetPos([-5, 0, 12]); break;
      case 'SEATS': setTargetPos([0, 10, 5]); break;
      case 'CHECKOUT': setTargetPos([0, 0, 15]); break;
      default: setTargetPos([0, 0, 8]);
    }
  }, [currentStep]);

  return (
    <>
      <PerspectiveCamera makeDefault position={targetPos} fov={45} />
      <ambientLight intensity={0.5} />
      <pointLight position={[10, 10, 10]} intensity={1} />
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
      
      <Float speed={1.5} rotationIntensity={0.5} floatIntensity={1}>
        <Cloud opacity={0.5} speed={0.4} width={10} depth={1.5} segments={20} position={[-5, -2, -5]} />
        <Cloud opacity={0.3} speed={0.4} width={10} depth={1.5} segments={20} position={[5, 1, -10]} />
      </Float>

      <Environment preset="night" />
    </>
  );
};

const App: React.FC = () => {
  const currentStep = useStore((state) => state.currentStep);

  return (
    <div className="relative w-full h-screen bg-slate-950 text-slate-50 overflow-hidden">
      {/* 3D Background */}
      <div className="absolute inset-0 z-0">
        <Canvas shadows>
          <Suspense fallback={null}>
            <Scene />
          </Suspense>
        </Canvas>
      </div>

      {/* UI Overlay */}
      <div className="relative z-10 w-full h-full pointer-events-none">
        <AnimatePresence mode="wait">
          {currentStep === 'HERO' && <Hero key="hero" />}
          {currentStep === 'SEARCH' && <FlightSearch key="search" />}
          {currentStep === 'RESULTS' && <FlightResults key="results" />}
          {currentStep === 'SEATS' && <SeatSelection key="seats" />}
          {currentStep === 'CHECKOUT' && <Checkout key="checkout" />}
          {currentStep === 'CONFIRMATION' && <Confirmation key="confirmation" />}
        </AnimatePresence>
      </div>

      {/* Persistent Navigation Brand */}
      <div className="absolute top-8 left-8 z-50 pointer-events-auto">
        <button 
          onClick={() => useStore.getState().reset()}
          className="flex items-center gap-2 group transition-all"
        >
          <div className="w-10 h-10 rounded-full bg-blue-600 flex items-center justify-center group-hover:bg-blue-500 transition-colors shadow-lg shadow-blue-900/20">
            <svg className="w-6 h-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
            </svg>
          </div>
          <span className="font-bold tracking-widest uppercase text-sm opacity-80 group-hover:opacity-100">Skybound</span>
        </button>
      </div>
    </div>
  );
};

export default App;
