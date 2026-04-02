import React from 'react';
import { motion } from 'framer-motion';
const leaders = [
  {
    name: 'Ahmed S. B.',
    role: 'Founder & CEO',
    bio: 'With over 25 years of experience in structural engineering, Ahmed leads the vision and strategic direction of ASB.',
    image: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Elena Rousset',
    role: 'Chief Architect',
    bio: 'Elena specializes in tropical luxury design, ensuring every project harmonizes perfectly with the Mauritian landscape.',
    image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400'
  },
  {
    name: 'Marc LeGrand',
    role: 'Head of Operations',
    bio: 'Marc oversees site management and logistics, ensuring our high standards of safety and efficiency are met island-wide.',
    image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&q=80&w=400'
  }
];
export function LeadershipTeam() {
  return (
    <section className="section-container">
      <div className="text-center mb-16">
        <h2 className="text-4xl font-bold text-white mb-4">Leadership Excellence</h2>
        <p className="text-white/60 text-lg">The expertise driving our success.</p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
        {leaders.map((leader, i) => (
          <motion.div
            key={leader.name}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.2 }}
            className="group"
          >
            <div className="aspect-[4/5] rounded-3xl overflow-hidden mb-6 border border-white/5 group-hover:border-sand/30 transition-colors">
              <img 
                src={leader.image} 
                alt={leader.name}
                className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500 scale-105 group-hover:scale-100"
              />
            </div>
            <h3 className="text-2xl font-bold text-white mb-1">{leader.name}</h3>
            <p className="text-sand font-semibold text-sm mb-4 tracking-wider uppercase">{leader.role}</p>
            <p className="text-white/60 leading-relaxed">{leader.bio}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}