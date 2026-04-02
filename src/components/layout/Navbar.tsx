import React, { useState } from 'react';
import { Menu, X, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLocation, Link } from 'react-router-dom';
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();
  const navLinks = [
    { name: 'Home', href: '/', isHash: false },
    { name: 'About', href: '/about', isHash: false },
    { name: 'Projects', href: '/projects', isHash: false },
    { name: 'Services', href: '/services', isHash: false },
    { name: 'Contact', href: '/#contact', isHash: true },
  ];
  const isActive = (href: string) => {
    if (href === '/' && location.pathname === '/') return true;
    if (href === '/about' && location.pathname === '/about') return true;
    if (href === '/projects' && location.pathname === '/projects') return true;
    if (href === '/services' && location.pathname === '/services') return true;
    return false;
  };
  return (
    <nav className="fixed top-0 w-full z-50 py-4">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-panel px-6 py-3 rounded-full grid grid-cols-2 md:grid-cols-3 items-center">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 justify-start group">
            <Hammer className="h-6 w-6 text-sand group-hover:rotate-12 transition-transform" />
            <span className="text-lg font-bold tracking-tight text-white whitespace-nowrap">
              ASB <span className="text-sand">CONSTRUCTION</span>
            </span>
          </Link>
          {/* Nav Links */}
          <div className="hidden md:flex items-center justify-center space-x-8">
            {navLinks.map((link) => (
              <React.Fragment key={link.name}>
                {link.isHash ? (
                  <a
                    href={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors",
                      isActive(link.href) ? "text-sand" : "text-white/70 hover:text-sand"
                    )}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors",
                      isActive(link.href) ? "text-sand" : "text-white/70 hover:text-sand"
                    )}
                  >
                    {link.name}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </div>
          {/* CTA */}
          <div className="hidden md:flex items-center justify-end">
            <Button asChild className="bg-sand hover:bg-sand/90 text-charcoal font-bold rounded-full px-6 h-9 text-xs">
              <a href="/#contact">Request Quote</a>
            </Button>
          </div>
          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center justify-end">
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
              <React.Fragment key={link.name}>
                {link.isHash ? (
                  <a
                    href={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-lg font-medium py-2 border-b border-white/5",
                      isActive(link.href) ? "text-sand" : "text-white/80"
                    )}
                  >
                    {link.name}
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    onClick={() => setIsOpen(false)}
                    className={cn(
                      "text-lg font-medium py-2 border-b border-white/5",
                      isActive(link.href) ? "text-sand" : "text-white/80"
                    )}
                  >
                    {link.name}
                  </Link>
                )}
              </React.Fragment>
            ))}
            <Button asChild className="bg-sand hover:bg-sand/90 text-charcoal font-bold w-full rounded-xl py-6">
              <a href="/#contact" onClick={() => setIsOpen(false)}>Request Quote</a>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}