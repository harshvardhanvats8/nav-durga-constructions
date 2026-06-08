import React from 'react';
import { Phone, MessageSquare, MapPin } from 'lucide-react';

interface StickyCTAProps {
  onOpenConsultation: () => void;
}

export default function StickyCTA({ onOpenConsultation }: StickyCTAProps) {
  return (
    <div 
      className="fixed bottom-0 inset-x-0 z-40 bg-primary/95 backdrop-blur-md border-t border-white/10 p-2 md:hidden shadow-2xl flex items-center justify-between gap-2"
      id="mobile-sticky-quick-bar"
    >
      {/* 1. Phone dialer */}
      <a
        href="tel:08809872029"
        className="flex-1 h-12 rounded-sm bg-accent text-primary flex items-center justify-center gap-1.5 font-mono text-[10px] font-black uppercase tracking-wider shadow"
        id="sticky-phone-call-anchor"
      >
        <Phone className="w-3.5 h-3.5 text-primary fill-current" />
        <span>Call Now</span>
      </a>

      {/* 2. WhatsApp chat */}
      <a
        href="https://wa.me/918809872029?text=Hello%20Nav%20Durga%20Construction%20Patna,%20I'd%20like%20to%20get%20a%20consultation%20for%20my%20home."
        target="_blank"
        rel="noopener noreferrer"
        className="flex-1 h-12 rounded-sm bg-[#25D366] text-white flex items-center justify-center gap-1.5 font-mono text-[10px] font-extrabold uppercase tracking-wider shadow"
        id="sticky-whatsapp-anchor"
      >
        <MessageSquare className="w-3.5 h-3.5 text-white fill-current" />
        <span>WhatsApp</span>
      </a>

      {/* 3. Book consultation directly */}
      <button
        onClick={onOpenConsultation}
        className="flex-1 h-12 rounded-sm bg-primary-light border border-white/20 text-white flex items-center justify-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider cursor-pointer"
        id="sticky-book-consultation-btn"
      >
        <MapPin className="w-3.5 h-3.5 text-accent" />
        <span>Book Visit</span>
      </button>
    </div>
  );
}
