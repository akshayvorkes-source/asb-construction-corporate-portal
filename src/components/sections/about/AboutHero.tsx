import React from 'react';
import { motion } from 'framer-motion';
export function AboutHero() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden bg-charcoal">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541976590-7139414bc5c6?auto=format&fit=crop&q=80&w=2000"
          alt="Architectural Blueprint"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/0 via-charcoal/50 to-charcoal" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sand font-bold tracking-widest uppercase text-sm mb-6 block">Our Mission</span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-8 tracking-tight">
            Building with <span className="text-sand">Purpose</span> & Integrity.
          </h1>
          <p className="text-xl md:text-2xl text-white/70 max-w-3xl mx-auto leading-relaxed">
            To transform the architectural landscape of Mauritius by merging engineering precision with timeless luxury.
          </p>
        </motion.div>
      </div>
    </section>
  );
}