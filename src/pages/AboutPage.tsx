import React, { useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/sonner';
import { AboutHero } from '@/components/sections/about/AboutHero';
import { CompanyStory } from '@/components/sections/about/CompanyStory';
import { CoreValues } from '@/components/sections/about/CoreValues';
import { LeadershipTeam } from '@/components/sections/about/LeadershipTeam';
import { ExperienceTimeline } from '@/components/sections/about/ExperienceTimeline';
import { LocalExpertise } from '@/components/sections/about/LocalExpertise';
import { ChatWidget } from '@/components/ai/ChatWidget';
export function AboutPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="relative min-h-screen bg-background selection:bg-sand selection:text-charcoal overflow-x-hidden">
      <Navbar />
      <main>
        <AboutHero />
        <CompanyStory />
        <CoreValues />
        <LeadershipTeam />
        <ExperienceTimeline />
        <LocalExpertise />
      </main>
      <Footer />
      <ChatWidget />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}