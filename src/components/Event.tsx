import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Calendar, Clock, MapPin, Shirt } from "lucide-react";
import { weddingData } from "../data/weddingData";

const MarigoldGarland: React.FC = () => (
  <div className="flex justify-center gap-1 my-4 overflow-hidden">
    {Array.from({ length: 20 }).map((_, i) => (
      <div
        key={i}
        className="w-5 h-5 rounded-full flex-shrink-0"
        style={{
          background: `radial-gradient(circle, ${
            i % 3 === 0 ? "#FF8C00" : i % 3 === 1 ? "#FFB800" : "#FF6B35"
          } 30%, transparent 100%)`,
          opacity: 0.7 + (i % 2) * 0.3,
          transform: `translateY(${Math.sin(i * 0.8) * 4}px)`,
        }}
      />
    ))}
  </div>
);

const HaldiDrop: React.FC<{ style?: React.CSSProperties }> = ({ style }) => (
  <div
    className="absolute w-3 h-3 rounded-full opacity-20 animate-float"
    style={{ background: "radial-gradient(circle, #FFD700, #FF8C00)", ...style }}
  />
);

const PalaceArch: React.FC = () => (
  <svg viewBox="0 0 800 200" fill="none" className="w-full opacity-30">
    <path d="M0 200 L0 100 Q200 -20 400 40 Q600 -20 800 100 L800 200Z" fill="rgba(139,0,0,0.3)" />
    <path d="M0 200 L0 110 Q200 0 400 50 Q600 0 800 110 L800 200" stroke="#D4A017" strokeWidth="1.5" fill="none" />
    <path d="M100 200 L100 130 Q300 30 400 70 Q500 30 700 130 L700 200" stroke="#D4A017" strokeWidth="0.5" fill="none" opacity="0.5" />
    {[150, 300, 400, 500, 650].map((x, i) => {
      const y = i === 2 ? 50 : i === 1 || i === 3 ? 30 : 90;
      return (
        <g key={i}>
          <circle cx={x} cy={y} r="5" fill="#D4A017" opacity="0.6" />
          <path d={`M${x} ${y} L${x} ${y + 15}`} stroke="#D4A017" strokeWidth="0.8" opacity="0.4" />
        </g>
      );
    })}
    <text x="400" y="160" textAnchor="middle" fill="rgba(212,160,23,0.25)" fontSize="16" fontFamily="serif" letterSpacing="8">
      ✦ OM ✦
    </text>
  </svg>
);

const DressCodePalette: React.FC<{ colors: string[]; theme: string; hint: string }> = ({ colors, theme, hint }) => (
  <div className="glass-card rounded-lg p-6 mt-6">
    <div className="flex items-center gap-3 mb-4">
      <Shirt size={18} className="text-gold-400" />
      <div>
        <p className="font-cinzel text-xs tracking-[3px] text-gold-400/70 uppercase">Dress Code</p>
        <p className="font-playfair text-lg text-cream-100 mt-0.5">{theme}</p>
      </div>
    </div>
    <p className="text-cream-200/60 text-sm font-light mb-4 italic">"{hint}"</p>
    <div className="flex gap-3">
      {colors.map((color, i) => (
        <div key={i} className="flex flex-col items-center gap-1">
          <div
            className="w-10 h-10 rounded-full border-2 border-white/10 shadow-lg hover:scale-110 transition-transform cursor-default"
            style={{ backgroundColor: color }}
          />
        </div>
      ))}
    </div>
  </div>
);

const Event: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const haldi = weddingData.events[0];
  const wedding = weddingData.events[1];

  const fadeUp = (i: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] },
  });

  return (
    <section
      id="event"
      ref={ref}
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1A0000 0%, #3A1A00 40%, #2D0A00 70%, #1A0000 100%)" }}
    >
      {/* Floating haldi drops */}
      {[
        { top: "10%", left: "5%", animationDelay: "0s" },
        { top: "20%", right: "8%", animationDelay: "1s" },
        { top: "60%", left: "3%", animationDelay: "2s" },
        { top: "70%", right: "6%", animationDelay: "0.5s" },
        { top: "40%", left: "10%", animationDelay: "1.5s" },
      ].map((style, i) => (
        <HaldiDrop key={i} style={{ ...style, animationDuration: `${5 + i}s` }} />
      ))}

      {/* Palace arch top */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none">
        <PalaceArch />
      </div>

      <div className="section-container relative z-10">
        {/* Section title */}
        <motion.div {...fadeUp(0)} className="text-center mb-16">
          <p className="font-cinzel text-xs tracking-[6px] text-gold-400/60 uppercase mb-4">The Celebrations</p>
          <h2 className="font-vibes text-6xl md:text-8xl gold-text">Wedding Events</h2>
          <div className="divider-ornament mt-4">
            <span className="text-saffron-500 text-2xl">✿</span>
          </div>
        </motion.div>

        {/* Events grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {/* Haldi Card */}
          <motion.div {...fadeUp(1)} className="relative">
            <div className="glass-card rounded-lg overflow-hidden">
              {/* Card header */}
              <div
                className="relative p-8 text-center overflow-hidden"
                style={{ background: "linear-gradient(135deg, rgba(255,140,0,0.15), rgba(255,184,0,0.1), rgba(255,107,53,0.1))" }}
              >
                <div className="absolute inset-0 mandala-bg opacity-20" />
                <div className="absolute top-0 left-0 w-full">
                  <MarigoldGarland />
                </div>
                <div className="mt-8">
                  <span className="text-5xl block mb-3">{haldi.icon}</span>
                  <h3 className="font-playfair text-3xl text-cream-100 mb-1">{haldi.title}</h3>
                  <p className="font-cinzel text-xs tracking-[3px] text-saffron-400/80 uppercase">{haldi.subtitle}</p>
                </div>
              </div>

              {/* Card body */}
              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-saffron-500/10 border border-saffron-500/30 flex items-center justify-center flex-shrink-0">
                    <Calendar size={14} className="text-saffron-400" />
                  </div>
                  <div>
                    <p className="font-cinzel text-xs tracking-[2px] text-gold-400/50 uppercase">Date</p>
                    <p className="text-cream-100 font-playfair">{haldi.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-saffron-500/10 border border-saffron-500/30 flex items-center justify-center flex-shrink-0">
                    <Clock size={14} className="text-saffron-400" />
                  </div>
                  <div>
                    <p className="font-cinzel text-xs tracking-[2px] text-gold-400/50 uppercase">Time</p>
                    <p className="text-cream-100 font-playfair">{haldi.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-saffron-500/10 border border-saffron-500/30 flex items-center justify-center flex-shrink-0">
                    <MapPin size={14} className="text-saffron-400" />
                  </div>
                  <div>
                    <p className="font-cinzel text-xs tracking-[2px] text-gold-400/50 uppercase">Venue</p>
                    <p className="text-cream-100 font-playfair">{haldi.venue}</p>
                    <p className="text-cream-200/60 text-sm">{haldi.city}</p>
                  </div>
                </div>

                <p className="text-cream-200/60 text-sm font-light leading-relaxed pt-2 border-t border-gold-500/10">
                  {haldi.description}
                </p>

                <DressCodePalette {...haldi.dressCode} />
              </div>
            </div>
          </motion.div>

          {/* Wedding Ceremony Card */}
          <motion.div {...fadeUp(2)} className="relative">
            <div className="glass-card rounded-lg overflow-hidden">
              <div
                className="relative p-8 text-center overflow-hidden"
                style={{ background: "linear-gradient(135deg, rgba(139,0,0,0.2), rgba(212,160,23,0.1), rgba(74,0,128,0.1))" }}
              >
                <div className="absolute inset-0 mandala-bg opacity-20" />
                <div className="mt-4">
                  <span className="text-5xl block mb-3">{wedding.icon}</span>
                  <h3 className="font-playfair text-3xl text-cream-100 mb-1">{wedding.title}</h3>
                  <p className="font-cinzel text-xs tracking-[3px] text-gold-400/80 uppercase">{wedding.subtitle}</p>
                </div>
              </div>

              <div className="p-8 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                    <Calendar size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="font-cinzel text-xs tracking-[2px] text-gold-400/50 uppercase">Date</p>
                    <p className="text-cream-100 font-playfair">{wedding.date}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                    <Clock size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="font-cinzel text-xs tracking-[2px] text-gold-400/50 uppercase">Time</p>
                    <p className="text-cream-100 font-playfair">{wedding.time}</p>
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0">
                    <MapPin size={14} className="text-gold-400" />
                  </div>
                  <div>
                    <p className="font-cinzel text-xs tracking-[2px] text-gold-400/50 uppercase">Venue</p>
                    <p className="text-cream-100 font-playfair">{wedding.venue}</p>
                    <p className="text-cream-200/60 text-sm">{wedding.city}</p>
                  </div>
                </div>

                <p className="text-cream-200/60 text-sm font-light leading-relaxed pt-2 border-t border-gold-500/10">
                  {wedding.description}
                </p>

                <DressCodePalette {...wedding.dressCode} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Event;
