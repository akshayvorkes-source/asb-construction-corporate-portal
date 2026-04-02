import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Calendar, Layers } from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog';
import { cn } from '@/lib/utils';
import { useNavigate } from 'react-router-dom';
const allProjects = [
  {
    id: 1,
    title: 'Emerald Bay Residences',
    location: 'Tamarin, Mauritius',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&q=80&w=1000',
    category: 'Residential',
    description: 'A collection of 12 ultra-luxury villas overlooking the Indian Ocean. Designed with sustainable materials and solar integration.',
    specs: ['12 Luxury Units', 'Zero Carbon Ready', 'Smart Home Integration'],
    span: 'md:col-span-2 md:row-span-2'
  },
  {
    id: 2,
    title: 'Oceanic Business Plaza',
    location: 'Port Louis',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000',
    category: 'Commercial',
    description: 'The premier business hub in the capital, featuring glass-morphic facades and high-speed infrastructure.',
    span: 'md:col-span-2'
  },
  {
    id: 3,
    title: 'The Sands Villa',
    location: 'Belle Mare',
    year: '2024',
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000',
    category: 'Luxury Villa',
    description: 'Bespoke architectural masterpiece blending modern brutalism with tropical warmth.',
    span: 'md:col-span-1'
  },
  {
    id: 4,
    title: 'Grand Port Waterfront',
    location: 'Mahebourg',
    year: '2021',
    image: 'https://images.unsplash.com/photo-1590059132212-f705e92131d2?auto=format&fit=crop&q=80&w=1000',
    category: 'Public Space',
    span: 'md:col-span-1'
  },
  {
    id: 5,
    title: 'Starlight Medical',
    location: 'Curepipe',
    year: '2023',
    image: 'https://images.unsplash.com/photo-1586771107445-d3ca888129ff?auto=format&fit=crop&q=80&w=1000',
    category: 'Healthcare',
    span: 'md:col-span-2'
  },
  {
    id: 6,
    title: 'Mountain View Estate',
    location: 'Moka',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1464146072230-91cabc9fa7c0?auto=format&fit=crop&q=80&w=1000',
    category: 'Residential',
    span: 'md:col-span-2'
  }
];
export function ProjectGallery() {
  const [selectedProject, setSelectedProject] = useState<typeof allProjects[0] | null>(null);
  const navigate = useNavigate();
  const handleInquiry = () => {
    setSelectedProject(null);
    navigate('/#contact');
  };
  return (
    <>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[250px]">
        {allProjects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            onClick={() => setSelectedProject(project)}
            className={cn(
              "group relative overflow-hidden rounded-3xl cursor-pointer glass-panel border-white/5",
              project.span || ""
            )}
          >
            <img
              src={project.image}
              alt={project.title}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/20 to-transparent opacity-0 group-hover:opacity-100 transition-all duration-500 flex flex-col justify-end p-8">
              <div className="translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                <span className="text-sand font-bold text-xs tracking-widest uppercase mb-2 block">{project.category}</span>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                <div className="flex items-center justify-between text-white/70 text-sm">
                  <span className="flex items-center gap-1"><MapPin className="h-3 w-3" /> {project.location}</span>
                  <ExternalLink className="h-5 w-5 text-sand" />
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      <Dialog open={!!selectedProject} onOpenChange={() => setSelectedProject(null)}>
        {selectedProject && (
          <DialogContent className="max-w-4xl bg-charcoal border-white/10 text-white rounded-3xl p-0 overflow-hidden outline-none">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="relative aspect-square lg:aspect-auto h-full min-h-[300px]">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="p-8 md:p-12 space-y-8 max-h-[80vh] overflow-y-auto">
                <div>
                  <div className="flex items-center gap-2 text-sand text-xs font-bold tracking-widest uppercase mb-4">
                    <Layers className="h-4 w-4" />
                    {selectedProject.category}
                  </div>
                  <DialogTitle className="text-4xl font-bold mb-4">{selectedProject.title}</DialogTitle>
                  <DialogDescription asChild>
                    <div className="text-white/60 text-lg leading-relaxed">
                      {selectedProject.description || "Leading architectural excellence in the heart of Mauritius. This project defines modern luxury and sustainable engineering."}
                    </div>
                  </DialogDescription>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-1">
                    <p className="text-white/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                      <MapPin className="h-3 w-3" /> Location
                    </p>
                    <p className="font-semibold">{selectedProject.location}</p>
                  </div>
                  <div className="space-y-1">
                    <p className="text-white/40 text-xs font-bold uppercase tracking-wider flex items-center gap-2">
                      <Calendar className="h-3 w-3" /> Completion
                    </p>
                    <p className="font-semibold">{selectedProject.year}</p>
                  </div>
                </div>
                {selectedProject.specs && (
                  <div className="space-y-4">
                    <p className="text-white/40 text-xs font-bold uppercase tracking-wider">Technical Highlights</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProject.specs.map(spec => (
                        <span key={spec} className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-xs font-medium text-sand">
                          {spec}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
                <div className="pt-8 border-t border-white/10">
                  <button 
                    onClick={handleInquiry}
                    className="w-full bg-sand hover:bg-sand/90 text-charcoal font-bold py-4 rounded-2xl transition-all"
                  >
                    Inquire About Similar Projects
                  </button>
                </div>
              </div>
            </div>
          </DialogContent>
        )}
      </Dialog>
    </>
  );
}