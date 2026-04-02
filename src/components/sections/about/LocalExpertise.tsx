import React from 'react';
import { motion } from 'framer-motion';
import { Map, TreePalm, Sun } from 'lucide-react';
export function LocalExpertise() {
  return (
    <section className="section-container">
      <div className="glass-panel p-10 md:p-16 rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent overflow-hidden relative">
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-sand/5 blur-[100px] rounded-full" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-sand font-bold tracking-widest uppercase text-sm mb-6 block">Why ASB Mauritius?</span>
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-8">Deeply Rooted in the Island's DNA</h2>
            <p className="text-lg text-white/60 mb-10 leading-relaxed">
              We understand that building in Mauritius requires more than just blueprints. It requires an intimate knowledge of our micro-climates, tropical soil conditions, and the unique salt-air environment of our coastlines.
            </p>
            <div className="space-y-6">
              {[
                { icon: TreePalm, text: 'Experts in tropical-resilient architecture.' },
                { icon: Map, text: 'Deep connections with local suppliers and talent.' },
                { icon: Sun, text: 'Specialized in solar-optimized residential design.' }
              ].map((item, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-xl bg-sand/10 flex items-center justify-center shrink-0">
                    <item.icon className="h-5 w-5 text-sand" />
                  </div>
                  <span className="text-white/80 font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="aspect-square rounded-3xl overflow-hidden border border-white/10"
          >
            <img 
              src="https://images.unsplash.com/photo-1589308078059-be1415eab4c3?auto=format&fit=crop&q=80&w=1000" 
              alt="Mauritius Tropical Landscape"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}