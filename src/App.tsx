import React from "react";
import { weddingData } from "./data/weddingData";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Couple from "./components/Couple";
import Event from "./components/Event";
import Info from "./components/Info";

const Footer: React.FC = () => {
  const { couple } = weddingData;
  return (
    <footer
      className="relative py-16 text-center overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1A0000, #0A0000)" }}
    >
      {/* Decorative border */}
      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500/30 to-transparent mb-12" />

      <div className="section-container">
        <p className="font-vibes text-5xl gold-text mb-3">{couple.initials}</p>
        <p className="font-cinzel text-xs tracking-[4px] text-gold-400/50 uppercase mb-6">
          {couple.tagline}
        </p>
        <p className="font-playfair text-cream-200/40 text-sm font-light">
          With love & blessings · June 2025 · Jaipur, Rajasthan
        </p>
        <div className="mt-8 flex justify-center gap-4 text-gold-400/30">
          <span>✦</span>
          <span>ॐ</span>
          <span>✦</span>
        </div>
      </div>

      <div className="h-px w-full bg-gradient-to-r from-transparent via-gold-500/20 to-transparent mt-12" />
    </footer>
  );
};

function App() {
  return (
    <div className="relative font-playfair">
      <Navbar />
      <Hero />
      <Couple />
      <Event />
      <Info />
      <Footer />
    </div>
  );
}

export default App;
