import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { weddingData } from "../data/weddingData";

const StarField: React.FC = () => (
  <div className="absolute inset-0 overflow-hidden pointer-events-none">
    {Array.from({ length: 40 }).map((_, i) => (
      <div
        key={i}
        className="absolute rounded-full bg-gold-300 animate-twinkle"
        style={{
          width: Math.random() * 3 + 1 + "px",
          height: Math.random() * 3 + 1 + "px",
          top: Math.random() * 100 + "%",
          left: Math.random() * 100 + "%",
          animationDelay: Math.random() * 3 + "s",
          animationDuration: 2 + Math.random() * 3 + "s",
          opacity: 0.3 + Math.random() * 0.4,
        }}
      />
    ))}
  </div>
);

const MandalaRings: React.FC = () => (
  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
    <div className="animate-rotate-mandala opacity-15">
      <svg width="700" height="700" viewBox="0 0 300 300" fill="none">
        <circle cx="150" cy="150" r="140" stroke="#D4A017" strokeWidth="0.6" strokeDasharray="4 6" />
        <circle cx="150" cy="150" r="120" stroke="#D4A017" strokeWidth="0.4" />
        <circle cx="150" cy="150" r="100" stroke="#D4A017" strokeWidth="0.6" strokeDasharray="2 4" />
        <circle cx="150" cy="150" r="80" stroke="#D4A017" strokeWidth="0.4" />
        <circle cx="150" cy="150" r="60" stroke="#D4A017" strokeWidth="0.6" />
        {Array.from({ length: 16 }).map((_, i) => {
          const angle = (i * 360) / 16;
          const rad = (angle * Math.PI) / 180;
          return (
            <line key={i}
              x1={150 + 30 * Math.cos(rad)} y1={150 + 30 * Math.sin(rad)}
              x2={150 + 140 * Math.cos(rad)} y2={150 + 140 * Math.sin(rad)}
              stroke="#D4A017" strokeWidth="0.3"
            />
          );
        })}
        {Array.from({ length: 8 }).map((_, i) => {
          const angle = i * 45;
          const rad = (angle * Math.PI) / 180;
          return (
            <circle key={i}
              cx={150 + 110 * Math.cos(rad)} cy={150 + 110 * Math.sin(rad)}
              r="5" stroke="#D4A017" strokeWidth="0.7" fill="rgba(212,160,23,0.08)"
            />
          );
        })}
      </svg>
    </div>
    <div
      className="absolute animate-rotate-mandala opacity-8"
      style={{ animationDirection: "reverse", animationDuration: "60s" }}
    >
      <svg width="500" height="500" viewBox="0 0 300 300" fill="none">
        <circle cx="150" cy="150" r="140" stroke="#D4A017" strokeWidth="0.4" />
        <circle cx="150" cy="150" r="100" stroke="#D4A017" strokeWidth="0.4" strokeDasharray="3 5" />
        {Array.from({ length: 12 }).map((_, i) => {
          const angle = (i * 360) / 12;
          const rad = (angle * Math.PI) / 180;
          return (
            <polygon key={i}
              points={`${150 + 110 * Math.cos(rad)},${150 + 110 * Math.sin(rad) - 8} ${150 + 110 * Math.cos(rad) + 5},${150 + 110 * Math.sin(rad) + 4} ${150 + 110 * Math.cos(rad) - 5},${150 + 110 * Math.sin(rad) + 4}`}
              fill="rgba(212,160,23,0.08)" stroke="#D4A017" strokeWidth="0.4"
            />
          );
        })}
      </svg>
    </div>
  </div>
);

const FloralCorners: React.FC = () => (
  <>
    {[
      { className: "absolute top-0 left-0 w-36 md:w-52 opacity-50" },
      { className: "absolute top-0 right-0 w-36 md:w-52 opacity-50 scale-x-[-1]" },
      { className: "absolute bottom-0 left-0 w-36 md:w-52 opacity-50 rotate-90" },
      { className: "absolute bottom-0 right-0 w-36 md:w-52 opacity-50 -rotate-90 scale-x-[-1]" },
    ].map((props, idx) => (
      <svg key={idx} viewBox="0 0 120 120" fill="none" {...props}>
        <path d="M5 5 Q40 5 5 40" stroke="#D4A017" strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M5 5 Q5 40 40 5" stroke="#D4A017" strokeWidth="1" fill="none" opacity="0.6" />
        <path d="M5 5 L80 5" stroke="#D4A017" strokeWidth="0.5" opacity="0.3" />
        <path d="M5 5 L5 80" stroke="#D4A017" strokeWidth="0.5" opacity="0.3" />
        {[0, 1, 2, 3].map((i) => {
          const t = i / 3;
          const x = 5 + t * 45;
          const y = 5 + (1 - t) * 45;
          return <circle key={i} cx={x} cy={y} r="2.5" fill="rgba(212,160,23,0.35)" stroke="#D4A017" strokeWidth="0.5" />;
        })}
        <circle cx="18" cy="18" r="8" stroke="#D4A017" strokeWidth="0.5" fill="rgba(212,160,23,0.06)" />
        <circle cx="18" cy="18" r="4" fill="rgba(212,160,23,0.1)" />
      </svg>
    ))}
  </>
);

const HangingBells: React.FC = () => (
  <div className="absolute top-0 left-0 right-0 flex justify-around px-4 md:px-20 pointer-events-none">
    {[0, 0.5, 1, 1.5, 2].map((delay, i) => (
      <div key={i} className="flex flex-col items-center">
        <div className="w-px h-10 md:h-16 bg-gradient-to-b from-transparent via-gold-600/40 to-gold-600/60" />
        <div className="animate-float-bell" style={{ animationDelay: `${delay}s` }}>
          <svg viewBox="0 0 36 54" width="28" height="42" fill="none">
            <path d="M18 3 Q25 3 29 10 Q33 17 33 27 Q33 37 18 40 Q3 37 3 27 Q3 17 7 10 Q11 3 18 3Z"
              fill="url(#bg)" stroke="#D4A017" strokeWidth="0.8" />
            <ellipse cx="18" cy="40" rx="10" ry="3.5" fill="#D4A017" opacity="0.7" />
            <circle cx="18" cy="45" r="3.5" fill="#D4A017" />
            <line x1="18" y1="3" x2="18" y2="0" stroke="#D4A017" strokeWidth="1.2" strokeLinecap="round" />
            <path d="M11 22 Q14.5 19 18 22 Q21.5 19 25 22" stroke="rgba(255,255,255,0.15)" strokeWidth="0.8" fill="none" />
            <defs>
              <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#FFD97A" />
                <stop offset="60%" stopColor="#D4A017" />
                <stop offset="100%" stopColor="#8B6914" />
              </linearGradient>
            </defs>
          </svg>
        </div>
      </div>
    ))}
  </div>
);

const PeacockFeathers: React.FC = () => (
  <>
    <div className="absolute left-2 md:left-10 top-1/2 -translate-y-1/2 opacity-25 md:opacity-40 pointer-events-none">
      <svg viewBox="0 0 60 160" fill="none" width="48" height="128" className="animate-float-slow">
        <path d="M30 155 Q28 100 20 60 Q15 30 30 5 Q45 30 40 60 Q32 100 30 155Z" fill="url(#pf1)" stroke="#D4A017" strokeWidth="0.5" />
        <ellipse cx="30" cy="30" rx="15" ry="20" fill="#1A6B5A" stroke="#D4A017" strokeWidth="0.8" />
        <ellipse cx="30" cy="30" rx="7" ry="10" fill="#0D4A35" />
        <ellipse cx="30" cy="30" rx="3" ry="5" fill="#0A2A20" />
        <defs>
          <linearGradient id="pf1" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A6B5A" />
            <stop offset="100%" stopColor="#1A3A28" />
          </linearGradient>
        </defs>
      </svg>
    </div>
    <div className="absolute right-2 md:right-10 top-1/2 -translate-y-1/2 opacity-25 md:opacity-40 pointer-events-none scale-x-[-1]">
      <svg viewBox="0 0 60 160" fill="none" width="48" height="128" className="animate-float">
        <path d="M30 155 Q28 100 20 60 Q15 30 30 5 Q45 30 40 60 Q32 100 30 155Z" fill="url(#pf2)" stroke="#D4A017" strokeWidth="0.5" />
        <ellipse cx="30" cy="30" rx="15" ry="20" fill="#1A6B5A" stroke="#D4A017" strokeWidth="0.8" />
        <ellipse cx="30" cy="30" rx="7" ry="10" fill="#0D4A35" />
        <ellipse cx="30" cy="30" rx="3" ry="5" fill="#0A2A20" />
        <defs>
          <linearGradient id="pf2" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1A6B5A" />
            <stop offset="100%" stopColor="#1A3A28" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  </>
);

const Hero: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "30%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const couple = weddingData.couple;

  return (
    <section
      id="hero"
      ref={ref}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1A0000 0%, #2D0505 30%, #3A0A0A 60%, #1A0000 100%)" }}
    >
      <StarField />

      <motion.div style={{ y }} className="absolute inset-0 pointer-events-none">
        <MandalaRings />
      </motion.div>

      <FloralCorners />
      <HangingBells />
      <PeacockFeathers />

      {/* Top arch */}
      <div className="absolute top-0 left-0 right-0 pointer-events-none opacity-40">
        <svg viewBox="0 0 600 120" fill="none" className="w-full" preserveAspectRatio="none">
          <path d="M0 120 Q150 0 300 20 Q450 0 600 120Z" fill="rgba(139,0,0,0.3)" />
          <path d="M0 120 Q150 10 300 30 Q450 10 600 120" stroke="#D4A017" strokeWidth="1.5" fill="none" />
          {[100, 200, 300, 400, 500].map((x, i) => {
            const y = i === 2 ? 30 : i === 1 || i === 3 ? 18 : 55;
            return <circle key={i} cx={x} cy={y} r="4" fill="#D4A017" opacity="0.7" />;
          })}
        </svg>
      </div>

      {/* Main content */}
      <motion.div style={{ opacity }} className="relative z-10 text-center px-4 mt-20">
        {/* Invitation label */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="flex items-center justify-center gap-3 mb-6"
        >
          <div className="h-px w-12 md:w-24 bg-gradient-to-r from-transparent to-gold-500/60" />
          <span className="text-gold-400">✦</span>
          <span className="font-cinzel text-xs tracking-[5px] text-gold-400/70 uppercase">You Are Invited</span>
          <span className="text-gold-400">✦</span>
          <div className="h-px w-12 md:w-24 bg-gradient-to-l from-transparent to-gold-500/60" />
        </motion.div>

        {/* Monogram */}
        <motion.div
          initial={{ opacity: 0, scale: 0.7, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <h1 className="font-vibes text-8xl md:text-[10rem] lg:text-[12rem] gold-text leading-none text-shadow-gold">
            {couple.initials}
          </h1>
        </motion.div>

        {/* Names */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.9 }}
          className="mt-2 flex items-center justify-center gap-4 md:gap-8"
        >
          <span className="font-playfair text-2xl md:text-4xl text-cream-100 tracking-wide font-light">
            {couple.groom.name}
          </span>
          <div className="flex flex-col items-center gap-1">
            <div className="w-px h-4 bg-gold-500/50" />
            <span className="text-gold-400 text-sm font-light italic">weds</span>
            <div className="w-px h-4 bg-gold-500/50" />
          </div>
          <span className="font-playfair text-2xl md:text-4xl text-cream-100 tracking-wide font-light">
            {couple.bride.name}
          </span>
        </motion.div>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.1 }}
          className="mt-6 font-cinzel text-xs md:text-sm tracking-[4px] md:tracking-[6px] text-gold-400/70 uppercase"
        >
          {couple.tagline}
        </motion.p>

        {/* Date pill */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 1.3 }}
          className="mt-8 inline-block glass-card px-8 py-3"
        >
          <p className="font-cinzel text-xs tracking-[3px] text-gold-300/70 uppercase">
            June 20 – 22 · 2025 · Jaipur, Rajasthan
          </p>
        </motion.div>

        {/* Scroll hint */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="mt-16 flex flex-col items-center gap-2"
        >
          <span className="font-cinzel text-xs tracking-[3px] text-gold-400/40 uppercase">Scroll to discover</span>
          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-px h-12 bg-gradient-to-b from-gold-500/40 to-transparent"
          />
        </motion.div>
      </motion.div>

      {/* Bottom wave */}
      <div className="absolute bottom-0 left-0 right-0 pointer-events-none">
        <svg viewBox="0 0 1440 60" fill="none" className="w-full">
          <path d="M0 60 Q360 0 720 20 Q1080 0 1440 60Z" fill="rgba(26,0,0,0.9)" />
          <path d="M0 60 Q360 5 720 25 Q1080 5 1440 60" stroke="rgba(212,160,23,0.2)" strokeWidth="1" fill="none" />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
