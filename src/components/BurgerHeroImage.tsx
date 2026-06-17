import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, Flame, Trophy, Play, Users, Clock, Award } from 'lucide-react';

export default function BurgerHeroImage() {
  const [isExploded, setIsExploded] = useState(false);
  const [isPlayingAlert, setIsPlayingAlert] = useState(false);

  // Stacking layers for the interactive exploded view
  const layers = [
    { label: 'Oatmeal-Seeded Top Bun', color: 'from-amber-500 to-amber-700 font-bold border-amber-800', shift: -70, calorie: 110, desc: 'Freshly baked double fermented artisan brioche' },
    { label: 'Caramelized Onion & Sweet Dill Pickles', color: 'from-yellow-600 to-amber-950 text-white/90 border-amber-900', shift: -45, calorie: 35, desc: 'Slow simmered local sweet yellow onions' },
    { label: 'Crisp Hand-Leafed Romaine & Tomatoes', color: 'from-emerald-500 to-green-700 text-white border-green-800', shift: -20, calorie: 10, desc: 'Organic, pesticide-free garden fresh tomatoes' },
    { label: 'Double Flame-Grilled Beef Patties', color: 'from-amber-900 to-zinc-950 text-amber-200 border-zinc-900', shift: 15, calorie: 480, desc: '100% grass-fed prime tender double slab' },
    { label: 'Melted Double Aged Cheddar Cheese', color: 'from-yellow-400 to-amber-500 border-amber-600', shift: 35, calorie: 220, desc: 'Aged 12 months sharp dairy melt' },
    { label: 'Signature Secret Smoked Sauce', color: 'from-orange-500 to-red-600 border-red-700', shift: 55, calorie: 50, desc: 'House recipe since 2015' },
    { label: 'Artisan Toasted Bottom Heel', color: 'from-amber-600 to-amber-800 border-amber-700', shift: 80, calorie: 90, desc: 'Toasted with seasoned garlic butter wash' }
  ];

  const handlePlayVideo = () => {
    setIsPlayingAlert(true);
    setTimeout(() => {
      setIsPlayingAlert(false);
    }, 3000);
  };

  return (
    <div className="relative w-full max-w-lg aspect-square flex flex-col items-center justify-center p-4 select-none">
      
      {/* Background radial soft glowing halo */}
      <div className="absolute inset-0 bg-gradient-to-tr from-orange-600/10 via-red-600/15 to-transparent rounded-full blur-3xl animate-pulse" />

      {/* Interactive toggle switch for Exploded Lab View */}
      <div className="absolute top-0 right-2 z-20 flex gap-2">
        <button
          onClick={() => setIsExploded(!isExploded)}
          className={`px-3 py-1.5 rounded-full text-xs font-mono uppercase tracking-wider font-semibold border transition-all flex items-center gap-1.5 ${
            isExploded
              ? 'bg-orange-600 border-orange-500 text-white shadow-lg shadow-orange-950/40'
              : 'bg-zinc-900/80 border-zinc-800 text-zinc-400 hover:text-white'
          }`}
        >
          <Award className="w-3.5 h-3.5" />
          {isExploded ? 'Realistic View' : 'Explode Ingredients'}
        </button>
      </div>

      {/* Floating alert when Video play is clicked */}
      <AnimatePresence>
        {isPlayingAlert && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            className="absolute top-10 mx-auto bg-orange-600 text-white font-mono text-xs uppercase px-4 py-2 rounded-2xl shadow-xl z-30 tracking-widest border border-orange-500/50 flex items-center gap-2"
          >
            <Flame className="w-4 h-4 animate-bounce" />
            Smoky Sizzle Sound Activated!
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main stage representation */}
      <div className="relative w-full h-[85%] flex items-center justify-center">
        
        {/* VIEW 1: Exploded anatomical burger layers with hover markers */}
        <AnimatePresence>
          {isExploded ? (
            <div className="relative w-full h-full flex flex-col items-center justify-center py-8">
              {layers.map((layer, index) => (
                <motion.div
                  key={layer.label}
                  initial={{ y: 150, opacity: 0, scale: 0.7 }}
                  animate={{ y: layer.shift, opacity: 1, scale: 1 }}
                  exit={{ y: 0, opacity: 0, scale: 0.9 }}
                  transition={{ type: 'spring', stiffness: 220, damping: 15, delay: index * 0.05 }}
                  className="absolute w-[80%] max-w-[280px] group cursor-pointer"
                >
                  <div className={`p-2.5 bg-gradient-to-r ${layer.color} border rounded-xl shadow-lg relative flex justify-between items-center transform hover:scale-[1.04] transition-transform duration-200`}>
                    <div className="text-left font-semibold">
                      <div className="text-[10px] md:text-xs font-extrabold uppercase tracking-wide leading-tight">
                        {layer.label}
                      </div>
                      <div className="text-[9px] text-white/60 font-medium leading-none mt-0.5 max-w-[190px] hidden group-hover:block transition-all animate-fadeIn">
                        {layer.desc}
                      </div>
                    </div>
                    <span className="text-[9px] md:text-[10px] font-mono shrink-0 bg-black/40 text-yellow-300 font-bold px-1.5 py-0.5 rounded-md self-center">
                      {layer.calorie} cal
                    </span>

                    {/* Laser line pointing away */}
                    <div className="absolute top-[50%] -right-3 w-3 h-0.5 bg-white/20 hidden group-hover:block" />
                  </div>
                </motion.div>
              ))}
            </div>
          ) : (
            /* VIEW 2: Realistic Floating Gorgeous Burger */
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="relative w-[340px] h-[340px] md:w-[380px] md:h-[380px] flex items-center justify-center group"
            >
              {/* Circular light halo orbit behind burger */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ repeat: Infinity, duration: 25, ease: 'linear' }}
                className="absolute inset-4 rounded-full border border-dashed border-orange-500/20"
              />

              {/* Burger Image itself - Floating */}
              <motion.div
                animate={{
                  y: [0, -12, 0],
                  rotate: [0, 1.5, 0]
                }}
                transition={{
                  repeat: Infinity,
                  duration: 6,
                  ease: "easeInOut"
                }}
                className="relative z-10 filter drop-shadow-[0_25px_25px_rgba(234,88,12,0.18)] cursor-grab active:cursor-grabbing hover:scale-[1.02] transition-transform duration-300"
              >
                <img
                  src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80"
                  alt="Premium Gourmet BurgerHub signature steakhouse burger model"
                  loading="eager"
                  className="w-[280px] h-[280px] md:w-[320px] md:h-[320px] object-cover rounded-[48px] border-4 border-[#1c1c24]/80 shadow-2xl"
                />

                {/* Video Play Button anchored */}
                <button
                  onClick={handlePlayVideo}
                  aria-label="Play burger sizzle reel"
                  className="absolute inset-0 m-auto w-16 h-16 bg-white/95 rounded-full flex items-center justify-center text-[#111] hover:scale-110 shadow-2xl border border-white hover:bg-orange-500 hover:text-white active:scale-95 transition-all z-20 group-hover:rotate-12"
                >
                  <Play className="w-6 h-6 fill-current pr-0.5 translation" />
                </button>
              </motion.div>

              {/* Extra micro widgets floating */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, delay: 0.5, ease: "easeInOut" }}
                className="absolute top-12 left-4 bg-[#111115]/90 border border-zinc-800 p-2 rounded-2xl flex items-center gap-1.5 z-20 shadow-xl"
              >
                <Flame className="w-4 h-4 text-orange-500 shrink-0" />
                <span className="text-[10px] text-white font-mono font-bold leading-none">FLAME GRILLED</span>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 5, delay: 1, ease: "easeInOut" }}
                className="absolute bottom-12 right-4 bg-[#111115]/90 border border-zinc-800 p-2 rounded-2xl flex items-center gap-1.5 z-20 shadow-xl"
              >
                <Trophy className="w-4 h-4 text-yellow-500 shrink-0" />
                <span className="text-[10px] text-white font-mono font-bold leading-none">AWARD WINNER</span>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Floating Statistics bottom card to match image style perfectly */}
      <div className="w-[90%] md:w-full bg-[#18181c]/95 border border-zinc-800/80 rounded-2xl px-5 py-3 shadow-xl backdrop-blur relative z-20">
        <div className="grid grid-cols-3 gap-2">
          
          {/* Rating */}
          <div className="text-center group cursor-pointer border-r border-zinc-800/60 pr-1">
            <div className="text-white text-base font-extrabold flex items-center justify-center gap-1">
              <Star className="w-4 h-4 fill-yellow-500 text-yellow-500" />
              <span>4.9</span>
            </div>
            <div className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider mt-0.5">
              Average Rating
            </div>
          </div>

          {/* Happy customers */}
          <div className="text-center group cursor-pointer border-r border-zinc-800/60 px-1">
            <div className="text-white text-base font-extrabold flex items-center justify-center gap-1">
              <Users className="w-4 h-4 text-orange-500" />
              <span>5K+</span>
            </div>
            <div className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider mt-0.5">
              Happy Guests
            </div>
          </div>

          {/* Average delivery time */}
          <div className="text-center group cursor-pointer pl-1">
            <div className="text-white text-base font-extrabold flex items-center justify-center gap-1">
              <Clock className="w-4 h-4 text-emerald-500" />
              <span>15m</span>
            </div>
            <div className="text-[10px] uppercase font-mono text-zinc-500 tracking-wider mt-0.5">
              Avg. Wait Time
            </div>
          </div>

        </div>
      </div>

    </div>
  );
}
