import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
const projects = [
  {
    title: 'Emerald Bay Residences',
    location: 'Tamarin, Mauritius',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    category: 'Residential'
  },
  {
    title: 'Oceanic Business Plaza',
    location: 'Port Louis, Mauritius',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
    category: 'Commercial'
  },
  {
    title: 'Grand Port Waterfront',
    location: 'Mahebourg, Mauritius',
    image: 'https://images.unsplash.com/photo-1590059132212-f705e92131d2?auto=format&fit=crop&q=80&w=1000',
    category: 'Public Space'
  },
  {
    title: 'The Sands Luxury Villa',
    location: 'Belle Mare, Mauritius',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000',
    category: 'Luxury Villa'
  },
  {
    title: 'Starlight Medical Center',
    location: 'Curepipe, Mauritius',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80&w=1000',
    category: 'Healthcare'
  },
  {
    title: 'Mountain View Estate',
    location: 'Moka, Mauritius',
    image: 'https://images.unsplash.com/photo-1464146072230-91cabc9fa7c0?auto=format&fit=crop&q=80&w=1000',
    category: 'Residential'
  }
];
export function ProjectsSection() {
  return (
    <section id="projects" className="section-container">
      <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-8">
        <div className="max-w-2xl">
          <span className="text-sand font-bold tracking-widest uppercase text-sm block mb-4">Portfolio</span>
          <h2 className="text-4xl md:text-5xl font-bold text-foreground">Our Latest Architectural Achievements</h2>
        </div>
        <div className="flex gap-4">
          <Button asChild variant="outline" className="rounded-full px-6 border-white/10 hover:bg-white/5">
            <Link to="/projects">All Projects</Link>
          </Button>
          <Button variant="outline" className="rounded-full px-6 border-white/10 hover:bg-white/5 hidden sm:inline-flex">Residential</Button>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <motion.div
            key={project.title}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group relative overflow-hidden rounded-3xl aspect-[4/3] cursor-pointer"
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-charcoal/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-8">
              <span className="text-sand font-semibold text-sm mb-2">{project.category}</span>
              <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
              <div className="flex items-center justify-between">
                <span className="text-white/70 text-sm">{project.location}</span>
                <ExternalLink className="h-5 w-5 text-white" />
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}