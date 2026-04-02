import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Target, Lightbulb, Users, Recycle, Cpu } from 'lucide-react';
const values = [
  { icon: Shield, title: 'Uncompromising Integrity', desc: 'We operate with absolute transparency, ensuring our clients are informed at every phase.' },
  { icon: Target, title: 'Precision Engineering', desc: 'Our team utilizes advanced structural analysis to ensure safety and longevity in every build.' },
  { icon: Lightbulb, title: 'Creative Innovation', desc: 'We embrace modern materials and smart building technologies to stay ahead of the curve.' },
  { icon: Users, title: 'Client Partnership', desc: 'We dont just work for you; we work with you to bring your unique vision to life.' },
  { icon: Recycle, title: 'Sustainability', desc: 'Committed to eco-friendly practices that protect the natural beauty of Mauritius.' },
  { icon: Cpu, title: 'Tech Driven', desc: 'From 3D modeling to project management software, we leverage technology for efficiency.' },
];
export function CoreValues() {
  return (
    <section className="bg-black/20 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-white mb-4">Our Core Values</h2>
          <p className="text-white/60 text-lg">The principles that guide every decision we make.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {values.map((v, i) => (
            <motion.div
              key={v.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              className="glass-panel p-8 rounded-3xl group hover:bg-white/5 hover:shadow-glow transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-sand/10 flex items-center justify-center mb-6 group-hover:bg-sand group-hover:scale-110 transition-all duration-300">
                <v.icon className="h-8 w-8 text-sand group-hover:text-charcoal" />
              </div>
              <h3 className="text-xl font-bold text-white mb-4">{v.title}</h3>
              <p className="text-white/60 leading-relaxed">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}