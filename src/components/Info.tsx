import React, { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin, CalendarPlus, Send, CheckCircle2, Phone, Mail } from "lucide-react";
import { weddingData } from "../data/weddingData";

const Info: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [form, setForm] = useState({ name: "", email: "", attending: "yes", guests: "1", message: "" });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const { events, rsvp, calendarDetails } = weddingData;
  const haldi = events[0];

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => { setLoading(false); setSubmitted(true); }, 1500);
  };

  const calendarUrl = () => {
    const { title, startDate, endDate, description, location } = calendarDetails;
    const params = new URLSearchParams({
      action: "TEMPLATE", text: title, dates: `${startDate}/${endDate}`,
      details: description, location,
    });
    return `https://calendar.google.com/calendar/render?${params.toString()}`;
  };

  const fadeUp = (i: number) => ({
    initial: { opacity: 0, y: 40 },
    animate: inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 },
    transition: { duration: 0.8, delay: i * 0.15, ease: [0.16, 1, 0.3, 1] as [number,number,number,number] },
  });

  return (
    <section
      id="info"
      ref={ref}
      className="relative py-24 md:py-36 overflow-hidden"
      style={{ background: "linear-gradient(180deg, #1A0000 0%, #2D0505 60%, #1A0000 100%)" }}
    >
      {/* Background pattern */}
      <div className="absolute inset-0 mandala-bg opacity-30 pointer-events-none" />

      <div className="section-container relative z-10">
        {/* Title */}
        <motion.div {...fadeUp(0)} className="text-center mb-16">
          <p className="font-cinzel text-xs tracking-[6px] text-gold-400/60 uppercase mb-4">Join Us</p>
          <h2 className="font-vibes text-6xl md:text-8xl gold-text">Be Part Of Our Story</h2>
          <div className="divider-ornament mt-4">
            <span className="text-gold-400 text-xl">✦</span>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Left column: Quick actions */}
          <div className="space-y-6">
            {/* Venue card */}
            <motion.div {...fadeUp(1)}>
              <a
                href={haldi.mapLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group block glass-card rounded-lg p-6 hover:border-gold-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-maroon-600/20 border border-maroon-400/30 flex items-center justify-center flex-shrink-0 group-hover:border-gold-500/50 transition-colors">
                    <MapPin size={20} className="text-gold-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-cinzel text-xs tracking-[3px] text-gold-400/60 uppercase mb-1">Venue</p>
                    <h3 className="font-playfair text-xl text-cream-100 mb-1">{haldi.venue}</h3>
                    <p className="text-cream-200/60 text-sm">{haldi.city}</p>
                    <p className="mt-3 font-cinzel text-xs tracking-[2px] text-gold-400 uppercase group-hover:text-gold-300 transition-colors">
                      View on Maps →
                    </p>
                  </div>
                </div>
              </a>
            </motion.div>

            {/* Add to Calendar card */}
            <motion.div {...fadeUp(2)}>
              <a
                href={calendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="group block glass-card rounded-lg p-6 hover:border-gold-500/40 transition-all duration-300 hover:-translate-y-1 hover:shadow-gold"
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-gold-500/10 border border-gold-500/30 flex items-center justify-center flex-shrink-0 group-hover:border-gold-500/50 transition-colors">
                    <CalendarPlus size={20} className="text-gold-400" />
                  </div>
                  <div className="flex-1">
                    <p className="font-cinzel text-xs tracking-[3px] text-gold-400/60 uppercase mb-1">Calendar</p>
                    <h3 className="font-playfair text-xl text-cream-100 mb-1">Save the Date</h3>
                    <p className="text-cream-200/60 text-sm">Add the Haldi Ceremony to your Google Calendar</p>
                    <p className="mt-3 font-cinzel text-xs tracking-[2px] text-gold-400 uppercase group-hover:text-gold-300 transition-colors">
                      Add to Calendar →
                    </p>
                  </div>
                </div>
              </a>
            </motion.div>

            {/* Contact card */}
            <motion.div {...fadeUp(3)}>
              <div className="glass-card rounded-lg p-6">
                <p className="font-cinzel text-xs tracking-[3px] text-gold-400/60 uppercase mb-4">For Enquiries</p>
                <div className="space-y-3">
                  <a href={`mailto:${rsvp.contact}`} className="flex items-center gap-3 text-cream-200/70 hover:text-gold-300 transition-colors">
                    <Mail size={16} className="text-gold-400" />
                    <span className="text-sm font-light">{rsvp.contact}</span>
                  </a>
                  <div className="flex items-center gap-3 text-cream-200/70">
                    <Phone size={16} className="text-gold-400" />
                    <span className="text-sm font-light">+91 98765 43210</span>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gold-500/10">
                  <p className="text-cream-200/50 text-xs font-light">
                    RSVP by <span className="text-gold-400">{rsvp.deadline}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Right column: RSVP Form */}
          <motion.div {...fadeUp(2)}>
            <div className="glass-card rounded-lg p-8">
              <div className="mb-6">
                <p className="font-cinzel text-xs tracking-[4px] text-gold-400/60 uppercase mb-2">Kindly Reply</p>
                <h3 className="font-playfair text-3xl text-cream-100">RSVP</h3>
                <div className="h-px w-16 bg-gradient-to-r from-gold-500/60 to-transparent mt-3" />
              </div>

              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <CheckCircle2 size={56} className="text-gold-400 mx-auto mb-4" />
                  <h4 className="font-playfair text-2xl text-cream-100 mb-2">Thank You, {form.name}!</h4>
                  <p className="text-cream-200/60 text-sm font-light">
                    We're thrilled you'll be joining us. See you at the celebrations!
                  </p>
                  <div className="mt-6">
                    <span className="font-vibes text-4xl gold-text">♥</span>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  {/* Name */}
                  <div>
                    <label className="block font-cinzel text-xs tracking-[2px] text-gold-400/60 uppercase mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      required
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className="w-full bg-white/5 border border-gold-500/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-light placeholder-cream-200/30 focus:outline-none focus:border-gold-500/50 focus:bg-white/8 transition-all"
                    />
                  </div>

                  {/* Email */}
                  <div>
                    <label className="block font-cinzel text-xs tracking-[2px] text-gold-400/60 uppercase mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      required
                      value={form.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className="w-full bg-white/5 border border-gold-500/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-light placeholder-cream-200/30 focus:outline-none focus:border-gold-500/50 transition-all"
                    />
                  </div>

                  {/* Attending + Guests */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block font-cinzel text-xs tracking-[2px] text-gold-400/60 uppercase mb-2">
                        Attending?
                      </label>
                      <select
                        name="attending"
                        value={form.attending}
                        onChange={handleChange}
                        className="w-full bg-maroon-900/80 border border-gold-500/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-light focus:outline-none focus:border-gold-500/50 transition-all"
                      >
                        <option value="yes">Joyfully Yes!</option>
                        <option value="no">Regretfully No</option>
                        <option value="maybe">Maybe</option>
                      </select>
                    </div>
                    <div>
                      <label className="block font-cinzel text-xs tracking-[2px] text-gold-400/60 uppercase mb-2">
                        Guests
                      </label>
                      <select
                        name="guests"
                        value={form.guests}
                        onChange={handleChange}
                        className="w-full bg-maroon-900/80 border border-gold-500/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-light focus:outline-none focus:border-gold-500/50 transition-all"
                      >
                        {[1,2,3,4,5].map(n => <option key={n} value={n}>{n} Guest{n > 1 ? "s" : ""}</option>)}
                      </select>
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block font-cinzel text-xs tracking-[2px] text-gold-400/60 uppercase mb-2">
                      Message for the Couple
                    </label>
                    <textarea
                      name="message"
                      rows={3}
                      value={form.message}
                      onChange={handleChange}
                      placeholder="Share your blessings..."
                      className="w-full bg-white/5 border border-gold-500/20 rounded-sm px-4 py-3 text-cream-100 text-sm font-light placeholder-cream-200/30 focus:outline-none focus:border-gold-500/50 transition-all resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-gold rounded-sm flex items-center justify-center gap-3 mt-2 disabled:opacity-70"
                  >
                    {loading ? (
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
                        className="w-4 h-4 border-2 border-maroon-900 border-t-transparent rounded-full"
                      />
                    ) : (
                      <>
                        <Send size={14} />
                        <span>Send RSVP</span>
                      </>
                    )}
                  </button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Info;
