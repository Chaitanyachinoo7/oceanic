import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Wind, Thermometer, Waves, Info, InfoIcon, Play, Pause, FastForward, Rewind, RotateCcw } from 'lucide-react';

export type ENSOPhase = 'neutral' | 'elnino' | 'lanina';

interface OceanViewProps {
  phase: ENSOPhase;
}

export const OceanView: React.FC<OceanViewProps> = ({ phase }) => {
  const [isPlaying, setIsPlaying] = useState(true);
  const [speed, setSpeed] = useState(1);

  // Configuration based on phase
  const config = {
    neutral: {
      warmBase: 240, // x-offset for warm water start
      warmEnd: 500,  // x-offset for warm water end
      thermoclineLeft: 400, // y position west
      thermoclineRight: 250, // y position east
      windStrength: 1,
      windDirection: 'left',
      upwellingStrength: 0.5,
      tempWest: 'Warm',
      tempEast: 'Cool',
    },
    elnino: {
      warmBase: 200,
      warmEnd: 750,
      thermoclineLeft: 350,
      thermoclineRight: 350,
      windStrength: 0.2,
      windDirection: 'left',
      upwellingStrength: 0.1,
      tempWest: 'Warm',
      tempEast: 'Warm',
    },
    lanina: {
      warmBase: 280,
      warmEnd: 400,
      thermoclineLeft: 450,
      thermoclineRight: 200,
      windStrength: 1.8,
      windDirection: 'left',
      upwellingStrength: 1,
      tempWest: 'Warm',
      tempEast: 'Very Cold',
    },
  }[phase];

  const togglePlay = () => setIsPlaying(!isPlaying);
  const adjustSpeed = (newSpeed: number) => setSpeed(newSpeed);

  return (
    <div className="relative w-full aspect-[21/9] bg-slate-950 rounded-2xl overflow-hidden border border-slate-800 shadow-2xl group/ocean">
      {/* Background Atmosphere */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-sky-900/50 to-transparent" />
      </div>

      <svg viewBox="0 0 1000 500" className="w-full h-full select-none">
        <defs>
          <linearGradient id="warmWaterGrad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#FF6B6B" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#fca5a5" stopOpacity="0.6" />
          </linearGradient>
          <linearGradient id="coldWaterGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#4ECDC4" />
            <stop offset="100%" stopColor="#08121F" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="5" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <marker id="arrowhead" markerWidth="10" markerHeight="7" refX="0" refY="3.5" orient="auto">
            <polygon points="0 0, 10 3.5, 0 7" fill="#4ECDC4" />
          </marker>
        </defs>

        {/* Labels: Continents */}
        <text x="100" y="470" className="fill-slate-500 font-mono text-sm uppercase tracking-widest">W. Pacific / Indonesia</text>
        <text x="750" y="470" className="fill-slate-500 font-mono text-sm uppercase tracking-widest">E. Pacific / S. America</text>

        {/* Cold Deep Water (Base) */}
        <rect x="0" y="0" width="1000" height="500" fill="#05070A" />
        
        {/* Deep Ocean Layer */}
        <motion.path
          initial={false}
          animate={{
            d: `M 0 500 V 300 C 300 ${config.thermoclineLeft}, 700 ${config.thermoclineRight}, 1000 300 V 500 Z`
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          fill="url(#coldWaterGrad)"
          className="opacity-90"
        />

        {/* Thermocline Line */}
        <motion.path
          initial={false}
          animate={{
            d: `M 0 300 C 300 ${config.thermoclineLeft}, 700 ${config.thermoclineRight}, 1000 300`
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          fill="none"
          stroke="#4ECDC4"
          strokeWidth="2"
          strokeDasharray="4 4"
          className="opacity-40"
        />

        {/* Warm Surface Layer */}
        <motion.path
          initial={false}
          animate={{
            d: `M 0 150 H ${config.warmEnd} Q ${config.warmEnd + 50} 150, ${config.warmEnd} 200 C 700 200, 300 200, 0 200 Z`
          }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
          fill="url(#warmWaterGrad)"
          filter="url(#glow)"
        />

        {/* Upwelling Arrows (Eastern Pacific) */}
        <AnimatePresence mode="popLayout">
          {config.upwellingStrength > 0.2 && (
            <motion.g
              key="upwelling"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="pointer-events-none"
            >
              {[0, 1, 2].map((i) => (
                <motion.path
                  key={i}
                  d={`M ${850 + i * 40} 350 L ${850 + i * 40} 250`}
                  stroke="#7dd3fc"
                  strokeWidth="2"
                  markerEnd="url(#arrowhead)"
                  animate={isPlaying ? {
                    y: [10, -10],
                    opacity: [0.5, 1, 0.5]
                  } : {}}
                  transition={{
                    duration: (2 / config.upwellingStrength) / speed,
                    repeat: isPlaying ? Infinity : 0,
                    delay: i * 0.4
                  }}
                />
              ))}
              <text x="830" y="380" className="fill-sky-300 text-[10px] font-bold uppercase">Upwelling</text>
            </motion.g>
          )}
        </AnimatePresence>

        {/* Trade Winds */}
        <motion.g
          animate={isPlaying ? { x: config.windDirection === 'left' ? [0, -50] : [0, 50] } : {}}
          transition={{ duration: (1 / config.windStrength) / speed, repeat: isPlaying ? Infinity : 0, ease: "linear" }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <motion.path
              key={i}
              d={`M ${1100 - i * 200} 80 H ${1000 - i * 200}`}
              stroke="#ffffff"
              strokeWidth="2"
              strokeOpacity={config.windStrength * 0.5}
            />
          ))}
        </motion.g>
        
        {/* Wind Label */}
        <motion.text 
          x="500" y="60" 
          textAnchor="middle"
          className="fill-white/80 font-bold text-xs uppercase tracking-[0.2em]"
          animate={{ opacity: config.windStrength > 0.5 ? 1 : 0.3 }}
        >
          {phase === 'elnino' ? 'Weakened Trade Winds' : 'Trade Winds'}
        </motion.text>

        {/* Temperature Indicators */}
        <rect x="50" y="100" width="100" height="40" rx="20" fill="rgba(0,0,0,0.5)" />
        <text x="100" y="125" textAnchor="middle" className="fill-orange-400 font-bold text-sm tracking-tight">{config.tempWest}</text>
        
        <rect x="850" y="100" width="100" height="40" rx="20" fill="rgba(0,0,0,0.5)" />
        <text x="900" y="125" textAnchor="middle" className={`font-bold text-sm tracking-tight ${phase === 'elnino' ? 'fill-orange-400' : 'fill-blue-400'}`}>
          {config.tempEast}
        </text>

        {/* Clouds and Rain (Convection) */}
        <motion.g
          animate={{ x: phase === 'elnino' ? 400 : (phase === 'lanina' ? -100 : 0) }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        >
          <g transform="translate(150, 40)">
            <motion.path
              d="M25,20 a15,15 0 1,1 0,-30 a20,20 0 1,1 30,0 a15,15 0 1,1 0,30 z"
              fill="white"
              className="opacity-40"
              animate={isPlaying ? { y: [0, -5, 0] } : {}}
              transition={{ duration: 4 / speed, repeat: isPlaying ? Infinity : 0 }}
            />
            {[1,2,3,4].map(i => (
              <motion.line
                key={i}
                x1={20 + i*10} y1="20" x2={15 + i*10} y2="40"
                stroke="#4ECDC4"
                strokeWidth="1.5"
                strokeOpacity="0.4"
                animate={isPlaying ? { y: [0, 10], opacity: [0, 1, 0] } : {}}
                transition={{ duration: 1.2 / speed, repeat: isPlaying ? Infinity : 0, delay: i * 0.2 }}
              />
            ))}
            <text x="35" y="-15" textAnchor="middle" className="fill-white/40 text-[10px] font-mono uppercase tracking-widest">Convection</text>
          </g>
        </motion.g>

        {/* Legends */}
        <g transform="translate(20, 420)">
           <circle cx="10" cy="10" r="5" fill="#FF6B6B" />
           <text x="25" y="15" className="fill-slate-400 text-[10px]">Warm Surface Water</text>
           <circle cx="10" cy="30" r="5" fill="#4ECDC4" />
           <text x="25" y="35" className="fill-slate-400 text-[10px]">Deep Cold Water</text>
        </g>
      </svg>
      
      {/* Floating Description Overlay */}
      <div className="absolute top-4 left-4 bg-slate-900/80 backdrop-blur border border-slate-700 p-3 rounded-lg max-w-xs pointer-events-none z-10">
        <h3 className="text-white font-bold text-sm mb-1 capitalize flex items-center gap-2">
          <Waves className="w-4 h-4 text-elnino" />
          {phase} Conditions
        </h3>
        <p className="text-slate-400 text-xs leading-relaxed">
          {phase === 'neutral' && "Normal pattern: Trade winds push warm surface water toward the West Pacific."}
          {phase === 'elnino' && "Trade winds weaken. Warm water sloshes eastward, depressing the thermocline."}
          {phase === 'lanina' && "Trade winds intensify. Cold water dominates the Central and Eastern tropical Pacific."}
        </p>
      </div>

      {/* Animation Controls */}
      <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-slate-900/90 backdrop-blur-md border border-white/10 p-2 rounded-2xl shadow-2xl translate-y-12 opacity-0 group-hover/ocean:translate-y-0 group-hover/ocean:opacity-100 transition-all duration-300 z-20">
        <div className="flex bg-black/40 rounded-xl p-1 gap-1">
          {[0.5, 1, 2].map((s) => (
            <button
              key={s}
              onClick={() => adjustSpeed(s)}
              className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-all ${
                speed === s ? 'bg-accent text-white' : 'text-white/40 hover:text-white'
              }`}
            >
              {s}x
            </button>
          ))}
        </div>
        
        <div className="h-6 w-px bg-white/10 mx-1" />

        <button 
          onClick={togglePlay}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white"
        >
          {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
        </button>

        <button 
          onClick={() => {
            setIsPlaying(false);
            setTimeout(() => setIsPlaying(true), 10);
          }}
          className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-white/10 transition-colors text-white/60 hover:text-white"
          title="Reset Animation"
        >
          <RotateCcw className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
