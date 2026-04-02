import React from 'react';
import { Facebook, Instagram, Linkedin, Mail, Phone, MapPin, Hammer } from 'lucide-react';
import { Link } from 'react-router-dom';
export function Footer() {
  return (
    <footer className="bg-charcoal text-white pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <Hammer className="h-8 w-8 text-sand" />
              <span className="text-xl font-bold tracking-tight">ASB CONSTRUCTION</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Leading premium construction services in Mauritius. Specializing in high-end residential and commercial builds since 2010.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-sand transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sand transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="text-gray-400 hover:text-sand transition-colors">
                <Linkedin className="h-5 w-5" />
              </a>
            </div>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li><Link to="/" className="hover:text-sand transition-colors">Home</Link></li>
              <li><Link to="/about" className="hover:text-sand transition-colors">About Us</Link></li>
              <li><Link to="/services" className="hover:text-sand transition-colors">Our Services</Link></li>
              <li><Link to="/projects" className="hover:text-sand transition-colors">Featured Projects</Link></li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Services</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li>Residential Construction</li>
              <li>Commercial Builds</li>
              <li>Interior Design & Fit-out</li>
              <li>Project Management</li>
              <li>Renovation & Restoration</li>
            </ul>
          </div>
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-400">
              <li className="flex items-start gap-3">
                <MapPin className="h-5 w-5 text-sand shrink-0" />
                <span>Bel Air, Flacq District<br />Mauritius, 41001</span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-5 w-5 text-sand shrink-0" />
                <span>+230 5555 1234</span>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-5 w-5 text-sand shrink-0" />
                <span>info@asbconstruction.mu</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-gray-500">
          <p>© {new Date().getFullYear()} ASB Construction Mauritius. All rights reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}