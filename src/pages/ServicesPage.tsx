import React, { useEffect } from 'react';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Toaster } from '@/components/ui/sonner';
import { ServicesHero } from '@/components/sections/services/ServicesHero';
import { ServiceFeatureBlock } from '@/components/sections/services/ServiceFeatureBlock';
import { ServiceCTA } from '@/components/sections/services/ServiceCTA';
import { ChatWidget } from '@/components/ai/ChatWidget';
import { Building2, Home, PaintBucket, HardHat } from 'lucide-react';
export function ServicesPage() {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <div className="relative min-h-screen bg-background selection:bg-sand selection:text-charcoal overflow-x-hidden">
      <Navbar />
      <main className="pt-20">
        <ServicesHero />
        <ServiceFeatureBlock
          icon={Home}
          title="Residential Construction"
          description="We specialize in creating bespoke luxury residences that blend Mauritian charm with contemporary architecture. From beachfront villas to hillside estates, our homes are built to endure and inspire."
          features={[
            "Custom Architectural Integration",
            "High-End Material Sourcing",
            "Energy-Efficient Smart Homes",
            "Landscape & Pool Coordination"
          ]}
          image="https://images.unsplash.com/photo-1613490493576-7fde63acd811?auto=format&fit=crop&q=80&w=1000"
        />
        <ServiceFeatureBlock
          icon={Building2}
          title="Commercial Development"
          description="ASB Construction delivers high-performance commercial spaces designed for the modern Mauritian economy. We focus on structural integrity, functional flow, and iconic aesthetic appeal."
          features={[
            "Grade-A Office Infrastructure",
            "Retail Hubs & Mixed-Use Spaces",
            "Steel Structure Expertise",
            "Compliance with National Standards"
          ]}
          image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&q=80&w=1000"
          reversed
        />
        <ServiceFeatureBlock
          icon={PaintBucket}
          title="Renovation & Restoration"
          description="Breathe new life into existing structures. We handle complex structural renovations and high-end interior fit-outs that significantly increase property value and functionality."
          features={[
            "Heritage Site Restoration",
            "Interior Design & Fit-out",
            "Structural Reinforcement",
            "Sustainable Retrofitting"
          ]}
          image="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&q=80&w=1000"
        />
        <ServiceFeatureBlock
          icon={HardHat}
          title="Project Management"
          description="Complete peace of mind for your investment. Our dedicated project managers oversee every detail, from initial planning permits to final handover, ensuring transparency and punctuality."
          features={[
            "Financial Budget Control",
            "Timeline & Milestone Tracking",
            "Quality Control Inspections",
            "Regulatory Compliance Handling"
          ]}
          image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&q=80&w=1000"
          reversed
        />
        <ServiceCTA />
      </main>
      <Footer />
      <ChatWidget />
      <Toaster richColors position="bottom-right" />
    </div>
  );
}