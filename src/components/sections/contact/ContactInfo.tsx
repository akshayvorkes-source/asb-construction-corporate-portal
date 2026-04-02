import React from 'react';
import { MapPin, Phone, Mail, Clock, ShieldCheck } from 'lucide-react';
export function ContactInfo() {
  return (
    <div className="space-y-10">
      <div className="space-y-6">
        <h3 className="text-2xl font-bold text-white">Visit Our Headquarters</h3>
        <div className="rounded-[2rem] overflow-hidden border border-white/10 h-[300px] shadow-2xl relative grayscale hover:grayscale-0 transition-all duration-700">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14983.824248404245!2d57.75333!3d-20.18722!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x217daa185966373b%3A0x6b864a757659550!2sBel%20Air%2C%20Mauritius!5e0!3m2!1sen!2smu!4v1713500000000!5m2!1sen!2smu"
            className="w-full h-full border-0 pointer-events-none"
            loading="lazy"
            title="ASB Construction HQ Map"
          />
          <div className="absolute inset-0 bg-charcoal/20 pointer-events-none" />
        </div>
      </div>
      <div className="grid grid-cols-1 gap-8">
        <div className="flex items-start gap-5">
          <div className="w-12 h-12 rounded-2xl bg-sand/10 flex items-center justify-center shrink-0 border border-sand/20">
            <MapPin className="h-6 w-6 text-sand" />
          </div>
          <div>
            <h4 className="text-white font-bold mb-1">Corporate Address</h4>
            <p className="text-white/60">Bel Air, Flacq District<br />Mauritius, 41001</p>
          </div>
        </div>
        <div className="flex items-start gap-5">
          <div className="w-12 h-12 rounded-2xl bg-sand/10 flex items-center justify-center shrink-0 border border-sand/20">
            <Phone className="h-6 w-6 text-sand" />
          </div>
          <div>
            <h4 className="text-white font-bold mb-1">Direct Lines</h4>
            <p className="text-white/60">+230 5555 1234 (Main)<br />+230 5555 5678 (Sales)</p>
          </div>
        </div>
        <div className="flex items-start gap-5">
          <div className="w-12 h-12 rounded-2xl bg-sand/10 flex items-center justify-center shrink-0 border border-sand/20">
            <Mail className="h-6 w-6 text-sand" />
          </div>
          <div>
            <h4 className="text-white font-bold mb-1">Inquiry Support</h4>
            <p className="text-white/60">info@asbconstruction.mu<br />tenders@asbconstruction.mu</p>
          </div>
        </div>
        <div className="flex items-start gap-5">
          <div className="w-12 h-12 rounded-2xl bg-sand/10 flex items-center justify-center shrink-0 border border-sand/20">
            <Clock className="h-6 w-6 text-sand" />
          </div>
          <div>
            <h4 className="text-white font-bold mb-1">Office Hours</h4>
            <p className="text-white/60">Monday — Friday: 08:00 - 17:00<br />Saturday: By Appointment Only</p>
          </div>
        </div>
      </div>
      <div className="glass-panel p-6 rounded-2xl bg-sand/5 border-sand/20 flex items-center gap-4">
        <ShieldCheck className="h-8 w-8 text-sand shrink-0" />
        <p className="text-sm text-sand/80 font-medium">
          All inquiries are handled with strict confidentiality under our Privacy Standards.
        </p>
      </div>
    </div>
  );
}