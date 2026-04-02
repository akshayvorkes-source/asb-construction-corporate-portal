import React from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2 } from 'lucide-react';
export function AboutSection() {
  const highlights = [
    'Premium Materials Sourcing',
    'Certified Professional Engineers',
    'On-time Project Delivery',
    'Local Mauritian Expertise',
    'Modern Architectural Design',
    'Sustainable Building Practices'
  ];
  return (
    <section id="about" className="section-container">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <div className="aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative z-10 border border-white/5">
            <img
              src="https://images.unsplash.com/photo-1503387762-592dea58ef21?auto=format&fit=crop&q=80&w=1200"
              alt="ASB Construction Leadership"
              className="w-full h-full object-cover grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
            />
          </div>
          <div className="absolute -bottom-8 -right-8 w-48 h-48 bg-sand/80 rounded-3xl -z-0 hidden md:block opacity-60" />
          <div className="absolute -top-8 -left-8 w-64 h-64 border-8 border-muted-blue/10 rounded-3xl -z-0 hidden md:block" />
        </motion.div>
        <motion.div
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-sand font-bold tracking-widest uppercase text-sm mb-4 block">Our Heritage</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-8 text-white leading-tight">
            Crafting Landmarks Across the Island of <span className="text-sand">Mauritius</span>
          </h2>
          <p className="text-white/60 text-lg mb-8 leading-relaxed">
            Founded with a vision to redefine the structural landscape of Mauritius, ASB Construction has grown into a premier builder known for reliability and precision. We don't just build walls; we create environments where people thrive.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10">
            {highlights.map((item) => (
              <div key={item} className="flex items-center gap-3">
                <CheckCircle2 className="h-5 w-5 text-sand shrink-0" />
                <span className="text-white/80 font-medium">{item}</span>
              </div>
            ))}
          </div>
          <div className="glass-panel p-6 rounded-2xl border-l-4 border-l-sand bg-white/5">
            <p className="italic text-white/70 text-lg">
              "Our commitment to quality and client satisfaction is the foundation of every project we undertake. We build with the next generation in mind."
            </p>
            <p className="mt-4 font-bold text-sand">— Ahmed S. B., Founder & CEO</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}