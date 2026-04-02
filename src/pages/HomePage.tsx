import React from 'react';
import { Toaster } from '@/components/ui/sonner';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { HeroSection } from '@/components/sections/HeroSection';
import { AboutSection } from '@/components/sections/AboutSection';
import { ServicesSection } from '@/components/sections/ServicesSection';
import { ProjectsSection } from '@/components/sections/ProjectsSection';
import { TestimonialsSection } from '@/components/sections/TestimonialsSection';
import { ContactSection } from '@/components/sections/ContactSection';
export function HomePage() {
  return (
    <div className="relative min-h-screen bg-background selection:bg-sand selection:text-charcoal overflow-x-hidden">
      <Navbar />
      <main>
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <ProjectsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
      <Footer />
      <Toaster richColors position="bottom-right" />
      {/* AI Usage Note */}
      <div className="fixed bottom-4 left-4 z-[60] group">
        <div className="bg-charcoal/80 backdrop-blur-md text-white/60 text-[10px] px-3 py-1.5 rounded-full border border-white/10 opacity-40 group-hover:opacity-100 transition-opacity">
          Note: This project has AI capabilities. There is a limit on requests across all user apps.
        </div>
      </div>
    </div>
  );
}