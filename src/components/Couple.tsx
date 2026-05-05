import React, { useRef } from "react";
import { motion, useInView, type Variants } from "framer-motion";
import { weddingData } from "../data/weddingData";

const ElephantSVG: React.FC<{ flip?: boolean; className?: string }> = ({ flip = false, className = "" }) => (
  <svg viewBox="0 0 120 100" fill="none" className={`${className} ${flip ? "scale-x-[-1]" : ""}`}>
    <ellipse cx="65" cy="60" rx="40" ry="30" fill="rgba(212,160,23,0.12)" stroke="#D4A017" strokeWidth="0.8" />
    <ellipse cx="55" cy="45" rx="22" ry="20" fill="rgba(212,160,23,0.1)" stroke="#D4A017" strokeWidth="0.8" />
    <path d="M33 45 Q20 50 15 65 Q12 75 18 78 Q22 80 25 75 Q27 68 35 65" fill="rgba(212,160,23,0.15)" stroke="#D4A017" strokeWidth="0.7" />
    <ellipse cx="44" cy="30" rx="8" ry="10" fill="rgba(212,160,23,0.1)" stroke="#D4A017" strokeWidth="0.7" />
    <ellipse cx="66" cy="30" rx="8" ry="10" fill="rgba(212,160,23,0.1)" stroke="#D4A017" strokeWidth="0.7" />
    <circle cx="44" cy="42" r="3" fill="rgba(212,160,23,0.3)" />
    <circle cx="66" cy="42" r="3" fill="rgba(212,160,23,0.3)" />
    <path d="M42 34 L46 30 M64 34 L68 30" stroke="#D4A017" strokeWidth="1.5" strokeLinecap="round" />
    {[40,50,60,70,80].map((x,i) => (
      <line key={i} x1={x} y1={85} x2={x} y2={98} stroke="#D4A017" strokeWidth="2" strokeLinecap="round" />
    ))}
    <ellipse cx="65" cy="57" rx="15" ry="6" fill="rgba(212,160,23,0.2)" stroke="#D4A017" strokeWidth="0.5" />
    <circle cx="65" cy="57" rx="4" ry="4" fill="#D4A017" opacity="0.4" />
  </svg>
);

const HeartFrame: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="relative inline-block">
    <div className="relative z-10 glass-card rounded-lg p-8 md:p-12">
      <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-gold-500/60 rounded-tl" />
      <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-gold-500/60 rounded-tr" />
      <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-gold-500/60 rounded-bl" />
      <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-gold-500/60 rounded-br" />
      {children}
    </div>
  </div>
);

const Couple: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const couple = weddingData.couple;

  const fadeUp: Variants = {
    hidden: { opacity: 0, y: 40 },
    visible: (i: number) => ({ opacity: 1, y: 0, transition: { duration: 0.8, delay: i * 0.15, ease: "easeOut" } }),
  };

  return (
    <section id="couple" ref={ref} className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1A0000 0%, #2D0505 50%, #1A0000 100%)" }}>
      {/* Mandala BG */}
      <div className="absolute inset-0 flex items-center justify-center opacity-5 pointer-events-none">
        <div className="w-[800px] h-[800px] border border-gold-500 rounded-full" />
        <div className="absolute w-[600px] h-[600px] border border-gold-500 rounded-full" />
        <div className="absolute w-[400px] h-[400px] border border-gold-500 rounded-full" />
      </div>

      <div className="section-container relative z-10">
        {/* Section title */}
        <motion.div
          custom={0} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="text-center mb-16"
        >
          <p className="font-cinzel text-xs tracking-[6px] text-gold-400/60 uppercase mb-4">The Beloved</p>
          <h2 className="font-vibes text-6xl md:text-8xl gold-text">Together Forever</h2>
          <div className="divider-ornament mt-4">
            <span className="text-gold-400 text-lg">❋</span>
          </div>
        </motion.div>

        {/* Couple cards */}
        <div className="grid md:grid-cols-3 gap-8 md:gap-4 items-center">
          {/* Groom */}
          <motion.div
            custom={1} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
            className="text-center"
          >
            <HeartFrame>
              <div className="w-28 h-28 mx-auto mb-4 rounded-full bg-gradient-to-br from-gold-700/30 to-maroon-600/30 border-2 border-gold-500/40 flex items-center justify-center">
                <span className="font-vibes text-5xl text-gold-300">R</span>
              </div>
              <h3 className="font-playfair text-2xl text-cream-100 mb-1">{couple.groom.fullName}</h3>
              <p className="font-cinzel text-xs tracking-[2px] text-gold-400/70 uppercase mb-3">The Groom</p>
              <p className="text-cream-200/60 text-sm font-light">{couple.groom.parents}</p>
            </HeartFrame>
          </motion.div>

          {/* Center ornament */}
          <motion.div
            custom={2} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
            className="flex flex-col items-center gap-6"
          >
            <div className="relative">
              <div className="w-32 h-32 md:w-40 md:h-40 rounded-full border-2 border-gold-500/30 flex items-center justify-center animate-pulse-gold">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full border border-gold-500/20 flex items-center justify-center">
                  <span className="font-vibes text-5xl md:text-6xl gold-text">♥</span>
                </div>
              </div>
            </div>
            <div className="text-center">
              <p className="font-vibes text-3xl text-gold-300 mb-2">Together</p>
              <p className="font-cinzel text-xs tracking-[3px] text-gold-400/50 uppercase">Since Always</p>
            </div>
            {/* Elephants */}
            <div className="flex items-end gap-2 opacity-50">
              <ElephantSVG className="w-16 h-14" />
              <ElephantSVG flip className="w-16 h-14" />
            </div>
          </motion.div>

          {/* Bride */}
          <motion.div
            custom={3} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
            className="text-center"
          >
            <HeartFrame>
              <div className="w-28 h-28 mx-auto mb-4 rounded-full bg-gradient-to-br from-maroon-500/30 to-gold-700/30 border-2 border-gold-500/40 flex items-center justify-center">
                <span className="font-vibes text-5xl text-gold-300">H</span>
              </div>
              <h3 className="font-playfair text-2xl text-cream-100 mb-1">{couple.bride.fullName}</h3>
              <p className="font-cinzel text-xs tracking-[2px] text-gold-400/70 uppercase mb-3">The Bride</p>
              <p className="text-cream-200/60 text-sm font-light">{couple.bride.parents}</p>
            </HeartFrame>
          </motion.div>
        </div>

        {/* Love story */}
        <motion.div
          custom={4} variants={fadeUp} initial="hidden" animate={inView ? "visible" : "hidden"}
          className="mt-16 max-w-2xl mx-auto text-center"
        >
          <div className="divider-ornament">
            <span className="text-gold-400 text-lg">✦</span>
          </div>
          <blockquote className="font-playfair text-lg md:text-xl italic text-cream-200/70 leading-relaxed mt-4">
            "{couple.loveStory}"
          </blockquote>
        </motion.div>
      </div>
    </section>
  );
};

export default Couple;
