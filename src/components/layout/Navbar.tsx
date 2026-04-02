import React, { useState, useEffect, useCallback } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, Hammer } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { useLocation, Link } from 'react-router-dom';
export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navLinks = [
    { name: 'Home', href: '/', isHash: false },
    { name: 'About', href: '/about', isHash: false },
    { name: 'Projects', href: '/projects', isHash: false },
    { name: 'Services', href: '/services', isHash: false },
    { name: 'Contact', href: '/contact', isHash: false },
  ];
  // Handle scroll effect for navbar styling
  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  const closeMenu = useCallback(() => setIsOpen(false), []);
  const isActive = (link: typeof navLinks[0]) => {
    const { pathname, hash } = location;
    if (link.isHash || link.name === 'Contact') {
      if (link.href === '/contact' && pathname === '/contact') return true;
      return hash === '#contact' || (pathname === '/' && hash === '#contact');
    }
    if (link.href === '/' && pathname === '/' && !hash) return true;
    if (link.href !== '/' && pathname === link.href) return true;
    return false;
  };
  return (
    <nav 
      className={cn(
        "fixed top-0 w-full z-[90] transition-all duration-300",
        scrolled ? "py-2" : "py-4"
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={cn(
          "glass-panel px-6 py-3 rounded-full grid grid-cols-2 md:grid-cols-3 items-center transition-all duration-300",
          scrolled ? "bg-black/60 shadow-glass-panel" : "bg-black/40"
        )}>
          {/* Logo */}
          <Link to="/" onClick={closeMenu} className="flex items-center gap-2 justify-start group">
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
                      "text-sm font-medium transition-colors relative py-1",
                      isActive(link) ? "text-sand" : "text-white/70 hover:text-sand"
                    )}
                  >
                    {link.name}
                    {isActive(link) && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-sand rounded-full" />
                    )}
                  </a>
                ) : (
                  <Link
                    to={link.href}
                    className={cn(
                      "text-sm font-medium transition-colors relative py-1",
                      isActive(link) ? "text-sand" : "text-white/70 hover:text-sand"
                    )}
                  >
                    {link.name}
                    {isActive(link) && (
                      <span className="absolute bottom-0 left-0 w-full h-0.5 bg-sand rounded-full" />
                    )}
                  </Link>
                )}
              </React.Fragment>
            ))}
          </div>
          {/* CTA */}
          <div className="hidden md:flex items-center justify-end">
            <Button asChild className="bg-sand hover:bg-sand/90 text-charcoal font-bold rounded-full px-6 h-9 text-xs transition-all active:scale-95 shadow-glow">
              <Link to="/contact">Request Quote</Link>
            </Button>
          </div>
          {/* Mobile Toggle */}
          <div className="md:hidden flex items-center justify-end">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-white p-2 focus:outline-none hover:bg-white/5 rounded-full transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>
      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            className="md:hidden absolute top-full left-4 right-4 mt-4"
            initial={{ opacity: 0, y: -10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.95 }}
            transition={{ type: 'spring', damping: 25, stiffness: 500 }}
          >
            <div className="glass-panel rounded-3xl p-6 space-y-4 bg-black/90 backdrop-blur-3xl border-white/10 shadow-2xl">
              <div className="flex flex-col space-y-2">
                {navLinks.map((link) => (
                  <React.Fragment key={link.name}>
                    {link.isHash ? (
                      <a
                        href={link.href}
                        onClick={closeMenu}
                        className={cn(
                          "text-lg font-medium py-3 px-4 rounded-xl transition-colors",
                          isActive(link) ? "bg-sand/10 text-sand" : "text-white/80 hover:bg-white/5"
                        )}
                      >
                        {link.name}
                      </a>
                    ) : (
                      <Link
                        to={link.href}
                        onClick={closeMenu}
                        className={cn(
                          "text-lg font-medium py-3 px-4 rounded-xl transition-colors",
                          isActive(link) ? "bg-sand/10 text-sand" : "text-white/80 hover:bg-white/5"
                        )}
                      >
                        {link.name}
                      </Link>
                    )}
                  </React.Fragment>
                ))}
                <div className="pt-4">
                  <Button asChild className="bg-sand hover:bg-sand/90 text-charcoal font-bold w-full rounded-2xl py-7 text-lg shadow-glow transition-all active:scale-95">
                    <Link to="/contact" onClick={closeMenu}>Request Quote</Link>
                  </Button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}