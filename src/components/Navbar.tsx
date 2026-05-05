import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

const navLinks = [
  { label: "Home", to: "hero" },
  { label: "Couple", to: "couple" },
  { label: "Haldi", to: "event" },
  { label: "RSVP", to: "info" },
];

const Navbar: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
      const sections = navLinks.map((n) => document.getElementById(n.to));
      const current = sections.find((s) => {
        if (!s) return false;
        const rect = s.getBoundingClientRect();
        return rect.top <= 80 && rect.bottom > 80;
      });
      if (current) setActive(current.id);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -80, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-maroon-900/95 backdrop-blur-md shadow-lg border-b border-gold-600/20"
            : "bg-transparent"
        }`}
      >
        <div className="section-container">
          <div className="flex items-center justify-between h-16 md:h-20">
            {/* Logo */}
            <button
              onClick={() => scrollTo("hero")}
              className="font-vibes text-3xl gold-text hover:opacity-80 transition-opacity"
            >
              H ❤ R
            </button>

            {/* Desktop Nav */}
            <ul className="hidden md:flex items-center gap-8">
              {navLinks.map((link) => (
                <li key={link.to}>
                  <button
                    onClick={() => scrollTo(link.to)}
                    className={`font-cinzel text-xs tracking-[3px] uppercase transition-all duration-300 ${
                      active === link.to
                        ? "text-gold-400"
                        : "text-cream-200/70 hover:text-gold-300"
                    }`}
                  >
                    {link.label}
                    {active === link.to && (
                      <motion.div
                        layoutId="nav-indicator"
                        className="h-px mt-1 bg-gold-400"
                      />
                    )}
                  </button>
                </li>
              ))}
            </ul>

            {/* RSVP Button (desktop) */}
            <button
              onClick={() => scrollTo("info")}
              className="hidden md:block btn-gold text-xs rounded-sm"
            >
              RSVP Now
            </button>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="md:hidden text-gold-400 hover:text-gold-300 transition-colors"
            >
              {menuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Dropdown */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed top-16 left-0 right-0 z-40 bg-maroon-900/98 backdrop-blur-lg border-b border-gold-600/20 md:hidden overflow-hidden"
          >
            <div className="section-container py-6 flex flex-col gap-4">
              {navLinks.map((link, i) => (
                <motion.button
                  key={link.to}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.08 }}
                  onClick={() => scrollTo(link.to)}
                  className={`font-cinzel text-sm tracking-[3px] uppercase text-left py-2 border-b border-gold-800/20 transition-colors ${
                    active === link.to ? "text-gold-400" : "text-cream-200/70"
                  }`}
                >
                  {link.label}
                </motion.button>
              ))}
              <button
                onClick={() => scrollTo("info")}
                className="btn-gold text-xs mt-2 rounded-sm"
              >
                RSVP Now
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
