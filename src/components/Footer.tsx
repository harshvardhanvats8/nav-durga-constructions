import React from 'react';
import { Compass, Phone, Mail, MapPin, Award, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenConsultation: () => void;
  onOpenAdmin: () => void;
}

export default function Footer({ onOpenConsultation, onOpenAdmin }: FooterProps) {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary pt-16 pb-24 md:pb-16 text-gray-400 font-sans border-t border-white/5 relative overflow-hidden" id="page-footer">
      {/* Structural theme blueprints */}
      <div className="absolute inset-0 blueprint-grid opacity-15 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 text-left">
          
          {/* Brand details column */}
          <div className="space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-sm bg-accent flex items-center justify-center">
                <Compass className="w-5 h-5 text-primary" />
              </div>
              <span className="font-display font-black text-white text-base uppercase tracking-wider">
                Nav Durga
              </span>
            </div>
            
            <p className="text-xs text-gray-400 font-light leading-relaxed">
              Nav Durga Construction is a premier builder, architect, and property dealer based in Patna, Bihar. Established on the core pillars of structural strength, Vastu compatibility, and clear litigation-free titles.
            </p>

            <div className="pt-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm bg-white/5 border border-white/10 text-[10px] text-accent uppercase font-semibold font-mono">
                <Award className="w-3 h-3" /> PMC Approved Lic: NVD-8809
              </span>
            </div>
          </div>

          {/* Quick Jumps Column */}
          <div className="space-y-4">
            <h4 className="text-white font-display font-bold text-xs uppercase tracking-wider font-mono">
              Quick Navigation
            </h4>
            <div className="h-0.5 bg-accent/20 w-12" />
            
            <ul className="space-y-2.5 text-xs text-left">
              {[
                { name: 'Corporate Profile', id: 'about' },
                { name: 'Our Specializations', id: 'services' },
                { name: 'Featured Portfolios', id: 'projects' },
                { name: 'Structural Phases', id: 'process' },
                { name: 'Customer Submissions', id: 'reviews' },
                { name: 'Office Coordinates', id: 'contact-location' }
              ].map((lnk, idx) => (
                <li key={idx}>
                  <button
                    onClick={() => {
                      const el = document.getElementById(lnk.id);
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="hover:text-accent transition-colors cursor-pointer text-left font-light"
                  >
                    ✦ {lnk.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Specializations column */}
          <div className="space-y-4">
            <h4 className="text-white font-display font-bold text-xs uppercase tracking-wider font-mono">
              Patna Core Services
            </h4>
            <div className="h-0.5 bg-accent/20 w-12" />

            <ul className="space-y-2 text-xs font-light">
              <li>• Residential duplex construction</li>
              <li>• Bailey Road ready-to-move apartments</li>
              <li>• Land plotting near Hasanpura / Beur</li>
              <li>• Vastu architectural map vetting</li>
              <li>• Elite modular false ceilings</li>
              <li>• Moisture control structural repairs</li>
            </ul>
          </div>

          {/* Quick Contact & Action column */}
          <div className="space-y-4">
            <h4 className="text-white font-display font-bold text-xs uppercase tracking-wider font-mono">
              Inquire Instantly
            </h4>
            <div className="h-0.5 bg-accent/20 w-12" />

            <div className="space-y-3.5 text-xs font-light">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-accent shrink-0 mt-0.5" />
                <span>Hasanpura Main Road, Beur, Patna, Bihar-800032</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-accent shrink-0" />
                <a href="tel:08809872029" className="hover:text-accent font-semibold text-white">088098 72029</a>
              </div>
            </div>

            <div className="pt-2">
              <button
                onClick={onOpenConsultation}
                className="w-full bg-accent hover:bg-accent-light text-primary font-bold text-[10px] uppercase tracking-wider py-2.5 px-4 rounded-sm transition-all shadow cursor-pointer text-center font-mono"
                id="footer-book-spot-btn"
              >
                Inquire Free Consultation
              </button>
            </div>
          </div>

        </div>

        {/* Bottom Line credits block */}
        <div className="border-t border-white/5 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs font-light" id="footer-credits-section">
          <div className="text-center md:text-left space-y-1">
            <p>© {currentYear} Nav Durga Construction. All rights reserved.</p>
            <p className="text-[10px] text-gray-500">
              Disclaimer: Local plot deals and structural drawings are subject to PMC regulations and verified legal mutation procedures.
            </p>
          </div>

          <div className="flex items-center gap-4">
            {/* Embedded back to top button */}
            <button
              onClick={handleScrollToTop}
              className="p-2.5 rounded-sm bg-white/5 border border-white/10 hover:border-accent hover:text-accent text-gray-400 transition-colors flex items-center gap-1 cursor-pointer font-mono"
              aria-label="Back to top"
              id="footer-scroll-back-btn"
            >
              <span className="text-[10px] font-sans font-bold uppercase tracking-wider">Scroll Top</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}
