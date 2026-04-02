import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
export function ServiceCTA() {
  return (
    <section className="section-container">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="glass-panel p-12 md:p-20 rounded-[3.5rem] text-center relative overflow-hidden bg-gradient-to-br from-white/5 to-transparent border-white/10"
      >
        <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
          <div className="absolute inset-0" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
        </div>
        <div className="relative z-10 max-w-3xl mx-auto space-y-8">
          <div className="w-16 h-16 bg-sand/20 rounded-full flex items-center justify-center mx-auto mb-8 animate-float">
            <Hammer className="h-8 w-8 text-sand" />
          </div>
          <h2 className="text-4xl md:text-6xl font-bold text-white tracking-tight">
            Ready to Start Your <span className="text-sand">Project?</span>
          </h2>
          <p className="text-xl text-white/60 leading-relaxed font-medium">
            Join the elite circle of property owners in Mauritius who trust ASB Construction for their architectural visions. Let's discuss your requirements today.
          </p>
          <div className="pt-8">
            <Button asChild size="lg" className="bg-sand hover:bg-sand/90 text-charcoal font-bold px-12 py-8 h-auto text-xl rounded-2xl group transition-all duration-300">
              <Link to="/contact">
                Get a Free Quote
                <ArrowRight className="ml-2 h-6 w-6 transition-transform group-hover:translate-x-2" />
              </Link>
            </Button>
          </div>
        </div>
      </motion.div>
    </section>
  );
}