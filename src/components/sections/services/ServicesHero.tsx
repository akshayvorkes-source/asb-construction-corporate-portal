import React from 'react';
import { motion } from 'framer-motion';
export function ServicesHero() {
  return (
    <section className="relative h-[60vh] md:h-[70vh] flex items-center justify-center overflow-hidden bg-charcoal">
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=2000"
          alt="Precision Engineering"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-charcoal/20 via-charcoal/60 to-charcoal" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="glass-panel p-10 md:p-16 rounded-[3rem] max-w-4xl mx-auto bg-black/40 backdrop-blur-xl border-white/10"
        >
          <span className="text-sand font-bold tracking-[0.4em] uppercase text-xs mb-6 block">Our Expertise</span>
          <h1 className="text-5xl md:text-7xl font-bold text-white mb-8 tracking-tighter">
            Precision Built. <span className="text-sand">Perfectly</span> Finished.
          </h1>
          <p className="text-xl text-white/70 leading-relaxed font-medium">
            From heavy structural engineering to the finest interior details, we provide comprehensive construction solutions across Mauritius.
          </p>
        </motion.div>
      </div>
    </section>
  );
}