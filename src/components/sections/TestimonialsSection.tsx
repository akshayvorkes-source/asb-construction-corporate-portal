import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
const testimonials = [
  {
    name: 'Robert Desvaux',
    role: 'Homeowner, Tamarin',
    text: 'ASB Construction exceeded our expectations. The attention to detail in our beachfront villa is world-class. They kept us informed every step of the way.',
    stars: 5
  },
  {
    name: 'Sarah Leclézio',
    role: 'CEO, Leclézio Commercial',
    text: 'Working with Ahmed and his team was a breath of fresh air. They managed our office complex project with absolute professionalism and met every deadline.',
    stars: 5
  },
  {
    name: 'Jean-Pierre Rousset',
    role: 'Property Developer',
    text: 'For high-end residential developments in Mauritius, there is no better partner than ASB. Their structural integrity and aesthetic vision are unmatched.',
    stars: 5
  }
];
export function TestimonialsSection() {
  return (
    <section id="testimonials" className="bg-black/40 backdrop-blur-sm py-24 border-y border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <span className="text-sand font-bold tracking-widest uppercase text-sm block mb-4">Reviews</span>
          <h2 className="text-4xl md:text-5xl font-bold text-white">Trusted by Leaders</h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((t, index) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="glass-panel p-8 rounded-3xl relative border-white/10 bg-white/5"
            >
              <Quote className="absolute top-6 right-8 h-10 w-10 text-sand/5" />
              <div className="flex gap-1 mb-6">
                {[...Array(t.stars)].map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-sand text-sand" />
                ))}
              </div>
              <p className="text-white/80 mb-8 italic leading-relaxed font-medium">"{t.text}"</p>
              <div>
                <h4 className="font-bold text-white">{t.name}</h4>
                <p className="text-sand/80 text-sm font-medium">{t.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}