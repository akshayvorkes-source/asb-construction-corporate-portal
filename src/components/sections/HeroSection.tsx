import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden bg-charcoal">
      {/* Background Image with Darker Overlay for better contrast */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Construction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/75" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full pt-20">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-8 md:p-12 rounded-[2.5rem] bg-black/40 backdrop-blur-2xl border-white/10 shadow-2xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-block px-4 py-1.5 rounded-full bg-sand/20 text-sand text-[10px] md:text-xs font-bold uppercase tracking-widest mb-6"
            >
              Mauritius #1 Premium Builder
            </motion.span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.1] mb-6">
              Building the <span className="text-sand">Future</span> of the Island
            </h1>
            <p className="text-base md:text-xl text-white/80 mb-10 leading-relaxed max-w-2xl font-medium">
              From luxurious beach villas to modern commercial hubs, we blend precision engineering with architectural elegance.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button asChild size="lg" className="bg-sand hover:bg-sand/90 text-charcoal font-bold px-8 py-7 h-auto text-lg rounded-2xl group transition-all duration-300">
                <Link to="/contact">
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white/20 text-white hover:bg-white/10 px-8 py-7 h-auto text-lg rounded-2xl backdrop-blur-sm transition-all duration-300">
                <Link to="/projects">
                  <Play className="mr-2 h-5 w-5 fill-current" />
                  View Portfolio
                </Link>
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
      <div className="absolute bottom-12 left-0 w-full hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-16 text-white border-l border-sand/60 pl-10">
            <div>
              <p className="text-4xl font-bold text-sand">15+</p>
              <p className="text-sm text-white/60 font-semibold">Years Excellence</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-sand">250+</p>
              <p className="text-sm text-white/60 font-semibold">Projects Built</p>
            </div>
            <div>
              <p className="text-4xl font-bold text-sand">100%</p>
              <p className="text-sm text-white/60 font-semibold">Quality Promise</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}