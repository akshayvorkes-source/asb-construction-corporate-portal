import React from 'react';
import { motion } from 'framer-motion';
const milestones = [
  { year: '2010', title: 'The Beginning', desc: 'ASB Construction founded in Bel Air with a small, dedicated team.' },
  { year: '2014', title: 'Expansion', desc: 'Secured first major commercial contract in Port Louis.' },
  { year: '2018', title: 'Luxury Milestone', desc: 'Completed our 50th high-end beachfront villa.' },
  { year: '2021', title: 'Sustainability Award', desc: 'Recognized for eco-friendly building practices in Moka.' },
  { year: '2024', title: 'Present Day', desc: 'Leading the way in premium construction across the entire island.' },
];
export function ExperienceTimeline() {
  return (
    <section className="py-24 bg-charcoal">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="text-4xl font-bold text-white text-center mb-20">Our Growth Journey</h2>
        <div className="relative">
          {/* Central Line */}
          <div className="absolute left-1/2 -translate-x-1/2 w-0.5 h-full bg-sand/20 hidden md:block" />
          <div className="space-y-12">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className={cn(
                  "flex flex-col md:flex-row items-center gap-8 md:gap-0",
                  i % 2 === 0 ? "md:flex-row-reverse" : ""
                )}
              >
                <div className="md:w-1/2 flex justify-center">
                  <div className="glass-panel p-8 rounded-3xl max-w-sm w-full border-white/5 hover:border-sand/20 transition-all">
                    <span className="text-3xl font-bold text-sand mb-2 block">{m.year}</span>
                    <h4 className="text-xl font-bold text-white mb-2">{m.title}</h4>
                    <p className="text-white/60">{m.desc}</p>
                  </div>
                </div>
                <div className="relative flex items-center justify-center">
                  <div className="w-4 h-4 rounded-full bg-sand shadow-glow z-10 hidden md:block" />
                </div>
                <div className="md:w-1/2" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(' ');
}