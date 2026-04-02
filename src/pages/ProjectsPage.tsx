import React, { useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/sonner';
import { ProjectsHero } from '@/components/sections/projects/ProjectsHero';
import { ProjectGallery } from '@/components/sections/projects/ProjectGallery';
import { ChatWidget } from '@/components/ai/ChatWidget';
export function ProjectsPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="relative min-h-screen bg-background selection:bg-sand selection:text-charcoal overflow-x-hidden">
      <Navbar />
      <main className="pt-20">
        <ProjectsHero />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
          <ProjectGallery />
        </div>
      </main>
      <Footer />
      <ChatWidget />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}