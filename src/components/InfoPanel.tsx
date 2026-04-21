import React from 'react';
import { motion } from 'motion/react';
import { Info, AlertTriangle, CloudRain, Sun, Thermometer } from 'lucide-react';
import { ENSOPhase } from './OceanView';

interface InfoPanelProps {
  phase: ENSOPhase;
}

export const InfoPanel: React.FC<InfoPanelProps> = ({ phase }) => {
  const content = {
    neutral: {
      title: "Neutral Phase",
      subtitle: "The Walker Circulation",
      description: "Under normal conditions, the 'Walker Circulation' is the dominant atmospheric pattern in the tropical Pacific, characterized by a robust pressure gradient.",
      impacts: [
        "Consistent Trade Winds: Strong winds blow from the High Pressure in the East to the Low Pressure in the West (Maritime Continent).",
        "Western Warm Pool: Warm surface waters accumulate in the West Pacific, where deep convection and heavy rainfall occur regularly.",
        "Eastern Cold Tongue: Intense upwelling off the coast of South America brings cold, nutrient-rich water to the surface, supporting massive fisheries.",
        "Thermocline Tilt: The thermocline (boundary between warm and cold water) is shallow in the East (~50m) and deep in the West (~150m).",
        "Stable Climate: Global weather patterns remain largely within their historical regional averages."
      ],
      mechanics: "The Walker Circulation is driven by the surface pressure difference between the East Pacific High and the Indonesia Low. Winds dragging surface water westward cause a 'pile-up' of heat in the west, while Coriolis-driven Ekman suction in the east pulls cold deep water upward.",
      learnMore: "https://www.climate.gov/news-features/blogs/enso/neutral-conditions-what-and-where-are-they",
      color: "text-white/40",
      accent: "bg-white",
      icon: <Info className="w-5 h-5 text-white/40" />
    },
    elnino: {
      title: "El Niño Phase",
      subtitle: "The Little Boy / Warming Anomaly",
      description: "El Niño is a periodic warming of sea surface temperatures in the central and east-central equatorial Pacific, occurring every 2-7 years.",
      impacts: [
        "Trade Wind Collapse: Trade winds significantly weaken or even reverse, allowing the warm pool of water to slosh back toward the Americas.",
        "Convection Shift: The center of deep convection and rainfall shifts from the Maritime Continent to the central and eastern Pacific.",
        "Suppressed Upwelling: The warm surface layer thickens in the East, 'capping' the cold nutrient-rich water and causing fishery collapses.",
        "Jet Stream Distortion: The Pacific jet stream moves South and East, bringing wetter conditions to the Southern US and drought to Australia.",
        "Global Temperature Spike: Large releases of oceanic heat into the atmosphere often make El Niño years some of the warmest on record."
      ],
      mechanics: "El Niño begins with a reduction in the pressure gradient (Southern Oscillation Index shift). This allows internal 'Kelvin waves' to propagate eastward along the equator, depressing the thermocline and warming the upper ocean layer in the East Pacific.",
      learnMore: "https://www.noaa.gov/education/resource-collections/ocean-coasts/el-nino",
      color: "text-elnino",
      accent: "bg-elnino",
      icon: <Sun className="w-5 h-5 text-elnino" />
    },
    lanina: {
      title: "La Niña Phase",
      subtitle: "The Little Girl / Cooling Anomaly",
      description: "La Niña represents the periodic cooling of ocean surface temperatures in the central and east-central equatorial Pacific, often following an El Niño.",
      impacts: [
        "Hyper-Trades: Trade winds become even stronger than normal, pushing the warm water pool aggressively toward Asia.",
        "Intense Upwelling: The 'Cold Tongue' in the East Pacific becomes exceptionally cold as more deep water is pulled to the surface.",
        "Drought in the US: The Polar Jet Stream shifts North, leaving the Southern US and Mexico much drier and warmer than average.",
        "Monsoon Enhancement: Increased moisture and instability lead to stronger monsoon rains in Australia and Southeast Asia.",
        "Atlantic Hurricanes: Reduced vertical wind shear over the Atlantic often leads to more frequent and intense hurricane seasons."
      ],
      mechanics: "La Niña is reinforced by the Bjerknes feedback loop: strong winds cool the East Pacific, which increases the pressure gradient, which in turn further strengthens the winds. This leads to a shallower-than-normal thermocline across the central basin.",
      learnMore: "https://oceanservice.noaa.gov/facts/ninanino.html",
      color: "text-lanina",
      accent: "bg-lanina",
      icon: <CloudRain className="w-5 h-5 text-lanina" />
    }
  }[phase];

  return (
    <motion.div
      key={phase}
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="grid grid-cols-1 md:grid-cols-12 gap-12 mt-4"
    >
      <div className="md:col-span-7 space-y-8">
        <div>
          <h2 className={`text-5xl font-light font-serif italic text-white leading-tight mb-2`}>
            {content.title}
          </h2>
          <p className="text-xs uppercase tracking-[0.3em] font-bold text-white/30 font-sans">
            {content.subtitle}
          </p>
        </div>
        
        <p className="text-white/70 text-lg leading-relaxed font-sans pr-12">
          {content.description}
        </p>

        <div className="bg-gradient-to-br from-white/5 to-transparent border border-white/5 p-8 rounded-3xl relative overflow-hidden backdrop-blur-sm">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Info className="w-16 h-16" />
          </div>
          <div className="flex justify-between items-start mb-4">
            <h4 className="text-[10px] font-bold text-white/30 uppercase tracking-[0.2em] flex items-center gap-2">
              <Thermometer className="w-4 h-4" />
              Core Dynamics & Mechanics
            </h4>
            <a 
              href={content.learnMore} 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-[10px] font-bold text-accent uppercase tracking-widest hover:underline flex items-center gap-1 group"
            >
              Scientific Entry 
              <span className="group-hover:translate-x-1 transition-transform">→</span>
            </a>
          </div>
          <p className="text-white/50 text-sm italic font-serif leading-relaxed">
            "{content.mechanics}"
          </p>
        </div>
      </div>

      <div className="md:col-span-5 space-y-6">
        <h3 className="text-white/80 font-bold flex items-center gap-2 mb-4 text-xs uppercase tracking-widest border-b border-white/10 pb-4">
          <AlertTriangle className="w-4 h-4 text-accent" />
          Global Teleconnections & Impacts
        </h3>
        <div className="grid grid-cols-1 gap-4">
          {content.impacts.map((impact, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group flex items-start gap-4 p-5 bg-white/5 border border-white/5 rounded-2xl hover:bg-white/10 hover:border-white/20 transition-all duration-300 shadow-sm"
            >
              <div className={`mt-2 w-1.5 h-1.5 rounded-full shrink-0 ${content.accent} group-hover:scale-150 transition-transform shadow-[0_0_8px_currentColor]`} />
              <span className="text-white/70 text-sm leading-snug font-medium italic font-serif">
                {impact}
              </span>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
