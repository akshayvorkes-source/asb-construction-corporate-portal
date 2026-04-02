import React from 'react';
import { motion } from 'framer-motion';
import { Building2, Home, Ruler, HardHat, ShieldCheck, PaintBucket } from 'lucide-react';
const services = [
  {
    icon: Home,
    title: 'Residential Design',
    description: 'Bespoke villa construction and luxury apartment blocks tailored to modern Mauritian living.'
  },
  {
    icon: Building2,
    title: 'Commercial Projects',
    description: 'High-performance office spaces and retail centers built for durability and aesthetic appeal.'
  },
  {
    icon: Ruler,
    title: 'Architecture & Planning',
    description: 'Comprehensive planning and innovative architectural design from concept to completion.'
  },
  {
    icon: HardHat,
    title: 'Project Management',
    description: 'Expert oversight ensuring every project meets strict budget and timeline requirements.'
  },
  {
    icon: ShieldCheck,
    title: 'Quality Assurance',
    description: 'Rigorous inspection standards ensuring your structure exceeds national building codes.'
  },
  {
    icon: PaintBucket,
    title: 'Renovations',
    description: 'Breathe new life into existing structures with our premium restoration and fit-out services.'
  }
];
export function ServicesSection() {
  return (
    <section id="services" className="bg-black/20 py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.span
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sand font-bold tracking-widest uppercase text-sm block mb-4"
          >
            What We Do
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-bold mb-6 text-white"
          >
            Comprehensive Solutions for Every Build
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-white/60 text-lg"
          >
            We offer an end-to-end suite of services designed to take the stress out of construction while delivering superior results.
          </motion.p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="glass-panel p-8 rounded-3xl hover:-translate-y-2 transition-all duration-300 group border-white/5 hover:border-white/20"
            >
              <div className="w-14 h-14 bg-sand/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-sand transition-colors">
                <service.icon className="h-7 w-7 text-sand group-hover:text-charcoal transition-colors" />
              </div>
              <h3 className="text-xl font-bold mb-4 text-white group-hover:text-sand transition-colors">{service.title}</h3>
              <p className="text-white/60 leading-relaxed group-hover:text-white/80 transition-colors">
                {service.description}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}