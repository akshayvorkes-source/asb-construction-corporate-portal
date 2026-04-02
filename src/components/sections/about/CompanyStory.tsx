import React from 'react';
import { motion } from 'framer-motion';
export function CompanyStory() {
  return (
    <section className="section-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="relative aspect-video lg:aspect-square rounded-3xl overflow-hidden border border-white/10"
        >
          <img 
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=1000" 
            alt="Construction Site Mauritius"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-sand/10 mix-blend-overlay" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <h2 className="text-4xl font-bold text-white">The ASB Story</h2>
          <div className="space-y-4 text-lg text-white/60 leading-relaxed">
            <p>
              ASB Construction was founded in 2010 with a singular focus: to raise the standard of building quality in Mauritius. Starting with small residential renovations, we quickly gained a reputation for our obsessive attention to detail and unwavering commitment to client timelines.
            </p>
            <p>
              Over the last decade, we have scaled our operations to manage multi-million dollar commercial projects and some of the island's most iconic beachfront estates. Yet, despite our growth, our core philosophy remains the same: treat every project as if it were our own home.
            </p>
            <p>
              Today, we are proud to be one of the most trusted names in the industry, blending international standards with deep local knowledge of the Mauritian environment.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}