/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { OceanView, ENSOPhase } from './components/OceanView';
import { InfoPanel } from './components/InfoPanel';
import { Waves, Thermometer, Globe, Wind, Zap } from 'lucide-react';

export default function App() {
  const [phase, setPhase] = useState<ENSOPhase>('neutral');

  const phases: { id: ENSOPhase; label: string; icon: any; color: string; accentColor: string }[] = [
    { id: 'neutral', label: 'Neutral State', icon: Globe, color: 'hover:bg-white/5 border-white/10', accentColor: 'group-hover:text-white' },
    { id: 'elnino', label: 'El Niño', icon: Zap, color: 'hover:bg-elnino/10 border-elnino/30', accentColor: 'text-elnino shadow-[0_0_10px_rgba(255,107,107,0.3)]' },
    { id: 'lanina', label: 'La Niña', icon: Wind, color: 'hover:bg-lanina/10 border-lanina/30', accentColor: 'text-lanina shadow-[0_0_10px_rgba(78,205,196,0.2)]' },
  ];

  return (
    <div className="min-h-screen bg-editorial-bg text-editorial-text selection:bg-accent/30 font-sans p-6 md:p-12 overflow-x-hidden">
      {/* Editorial Header */}
      <header className="relative z-10 mb-12 border-b border-white/10 pb-8 flex flex-col md:flex-row justify-between items-baseline max-w-7xl mx-auto">
        <div className="flex flex-col">
          <motion.h1 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="text-6xl md:text-8xl font-light tracking-tighter font-serif italic leading-none text-white"
          >
            Oceanic Pulse
          </motion.h1>
          <motion.p 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xs md:text-sm uppercase tracking-[0.4em] text-white/40 mt-3 font-semibold font-sans"
          >
            The ENSO Dynamics: El Niño & La Niña
          </motion.p>
        </div>
        
        <div className="text-right mt-6 md:mt-0">
          <p className="text-[10px] text-white/30 uppercase tracking-widest font-mono">Volume 04 // Pacific Climate System</p>
          <p className="text-lg font-serif italic text-accent">Inter-annual Variability</p>
        </div>
      </header>

      <main className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-12">
          {/* Phase Selector Rail */}
          <div className="md:col-span-3 flex flex-col gap-3">
             <span className="text-[10px] uppercase text-white/30 tracking-[0.2em] font-bold mb-2">Select Observable State</span>
             {phases.map((p) => (
                <button
                  key={p.id}
                  onClick={() => setPhase(p.id)}
                  className={`flex items-center gap-4 px-6 py-5 rounded-2xl border transition-all duration-500 group relative ${
                    phase === p.id 
                      ? 'bg-white/5 border-white/20 shadow-2xl' 
                      : `bg-transparent ${p.color} text-white/40`
                  }`}
                >
                  <p.icon className={`w-5 h-5 transition-colors ${phase === p.id ? p.accentColor : 'group-hover:text-white'}`} />
                  <span className={`font-bold tracking-tight text-sm uppercase ${phase === p.id ? 'text-white' : ''}`}>{p.label}</span>
                  {phase === p.id && (
                    <motion.div 
                      layoutId="active-pill"
                      className="absolute left-0 w-1 h-8 bg-accent rounded-full"
                    />
                  )}
                </button>
              ))}
          </div>

          {/* Visualization Stage */}
          <div className="md:col-span-9 space-y-12">
             <div className="relative rounded-3xl overflow-hidden border border-white/5 shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
                <OceanView phase={phase} />
             </div>
             
             <AnimatePresence mode="wait">
               <InfoPanel phase={phase} />
             </AnimatePresence>
          </div>
        </div>

        {/* Editorial Footer */}
        <footer className="mt-20 border-t border-white/10 pt-10 grid grid-cols-1 md:grid-cols-4 gap-12 items-start opacity-70">
          <div className="flex flex-col">
            <span className="text-[10px] uppercase text-white/30 tracking-widest mb-3 font-bold">Scientific Context</span>
            <p className="text-xs text-white/60 leading-relaxed font-sans">
              The ENSO cycle oscillates between warm and cold phases, dictated by a massive coupled system 
              of sea-surface temperature and atmospheric pressure across the equatorial Pacific.
            </p>
          </div>
          <div className="flex flex-col md:col-span-2 text-center items-center justify-center">
            <div className="mb-4 flex items-center gap-2">
              <div className="w-8 h-[1px] bg-white/20" />
              <p className="text-[10px] text-white/20 tracking-[0.4em] uppercase font-bold text-center">
                Cyclical Atmospheric Pressure & Temperature Gradient
              </p>
              <div className="w-8 h-[1px] bg-white/20" />
            </div>
            <div className="flex gap-8 text-[11px] uppercase tracking-widest font-bold text-white/40">
              <span className="cursor-pointer hover:text-white transition-colors underline underline-offset-8 decoration-accent/50">Historical Records</span>
              <span className="cursor-pointer hover:text-white transition-colors">Predictive Models</span>
            </div>
          </div>
          <div className="flex flex-col items-end text-right">
             <span className="text-[10px] uppercase text-white/30 tracking-widest mb-1 font-bold">Data Source</span>
             <span className="text-xs text-white/60 font-serif italic">NOAA Global Climate Center</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
