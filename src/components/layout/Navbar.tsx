import React, { useState } from 'react';
import { Menu, X, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About', href: '#about' },
    { name: 'Services', href: '#services' },
    { name: 'Projects', href: '#projects' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' },
  ];
  return (
    <nav className="fixed top-0 w-full z-50 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel px-6 py-3 rounded-full flex items-center justify-between">
          {/* Logo - Left aligned */}
          <div className="flex items-center gap-2 flex-1">
            <Hammer className="h-6 w-6 text-sand" />
            <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
              ASB <span className="text-sand">CONSTRUCTION</span>
            </span>
          </div>
          {/* Nav Links - Perfectly Centered */}
          <div className="hidden md:flex items-center justify-center space-x-8 flex-auto">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-sm font-medium text-white/70 hover:text-sand transition-colors"
              >
                {link.name}
              </a>
            ))}
          </div>
          {/* CTA - Right aligned */}
          <div className="hidden md:flex items-center justify-end flex-1">
            <Button asChild className="bg-sand hover:bg-sand/90 text-charcoal font-bold rounded-full px-6 h-9 text-xs">
              <a href="#contact">Get a Quote</a>
            </Button>
          </div>
          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 focus:outline-none"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-4 right-4 mt-4 glass-panel rounded-2xl p-6 space-y-4 animate-scale-in">
          <div className="flex flex-col space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium text-white/80 py-2 border-b border-white/5"
              >
                {link.name}
              </a>
            ))}
            <Button asChild className="bg-sand hover:bg-sand/90 text-charcoal font-bold w-full rounded-xl py-6">
              <a href="#contact" onClick={() => setIsOpen(false)}>Get a Quote</a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}