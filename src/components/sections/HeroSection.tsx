import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from '@/components/ui/button';
export function HeroSection() {
  return (
    <section id="home" className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=2000"
          alt="Premium Construction"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-charcoal/40" />
      </div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="glass-panel p-8 md:p-12 rounded-3xl"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="inline-block px-4 py-1.5 rounded-full bg-sand/20 text-sand text-sm font-semibold mb-6"
            >
              Excellence in Mauritius Construction
            </motion.span>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-tight mb-6">
              Building the <span className="text-sand">Future</span> of Mauritius
            </h1>
            <p className="text-lg text-white/80 mb-10 leading-relaxed max-w-2xl">
              From luxurious villas to state-of-the-art commercial hubs, we blend precision engineering with modern architectural elegance to build a better tomorrow.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-sand hover:bg-sand/90 text-charcoal font-bold px-8 py-6 h-auto text-lg group">
                Request a Quote
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline" className="border-white/40 text-white hover:bg-white/10 px-8 py-6 h-auto text-lg backdrop-blur-sm">
                <Play className="mr-2 h-5 w-5 fill-current" />
                View Portfolio
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
      {/* Stats overlay */}
      <div className="absolute bottom-12 left-0 w-full hidden lg:block">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex gap-12 text-white border-l-2 border-sand pl-8">
            <div>
              <p className="text-3xl font-bold">15+</p>
              <p className="text-sm text-white/60">Years Experience</p>
            </div>
            <div>
              <p className="text-3xl font-bold">250+</p>
              <p className="text-sm text-white/60">Projects Completed</p>
            </div>
            <div>
              <p className="text-3xl font-bold">100%</p>
              <p className="text-sm text-white/60">Quality Guaranteed</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}