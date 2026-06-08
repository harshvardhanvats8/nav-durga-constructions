import React, { useState, useEffect } from 'react';
import { Compass, Phone, MessageSquare, Menu, X, Landmark, Award } from 'lucide-react';

interface NavbarProps {
  onOpenConsultation: () => void;
  onOpenAdmin: () => void;
}

export default function Navbar({ onOpenConsultation, onOpenAdmin }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky navbar
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 transition-all duration-300">
      {/* Top micro bar for quick trust credentials */}
      <div className="bg-primary text-gray-200 text-[11px] font-sans border-b border-white/5 py-2 px-4 sm:px-6 md:px-8">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-1.5">
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-1 text-accent font-semibold uppercase tracking-wider">
              <Award className="w-3.5 h-3.5" /> Bihar RERA Approved Partner
            </span>
            <span className="hidden md:inline text-gray-400">|</span>
            <span className="hidden md:inline">Registered Office: Beur, Patna</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="text-gray-300">Hotline: <a href="tel:08809872029" className="hover:text-accent font-semibold transition-colors">088098 72029</a></span>
            <span className="text-gray-400">|</span>
            {/* Hidden admin access trigger */}
            <button 
              onClick={onOpenAdmin}
              className="text-gray-400 hover:text-accent transition-colors text-[10px] cursor-pointer"
              title="Agent Lead Database"
            >
              Leads Portal
            </button>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <nav
        className={`transition-all duration-300 px-4 sm:px-6 md:px-8 lg:px-12 ${
          isScrolled
            ? 'bg-primary/95 backdrop-blur-md py-3 shadow-lg border-b border-white/5'
            : 'bg-primary/90 backdrop-blur-sm py-4 sm:py-5'
        }`}
        id="main-nav-bar"
      >
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo element with Compass icon */}
          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="flex items-center gap-2.5 text-left group focus:outline-none cursor-pointer"
            id="brand-logo-btn"
          >
            <div className="w-10 h-10 rounded-sm bg-accent flex items-center justify-center shadow-md relative overflow-hidden group-hover:scale-105 transition-transform duration-300">
              {/* Geometric blueprints design background lines inside logo */}
              <div className="absolute inset-0 opacity-20 bg-linear-to-tr from-primary to-transparent" />
              <Compass className="w-6 h-6 text-primary animate-spin-slow group-hover:rotate-45 transition-transform duration-500" />
            </div>
            <div>
              <span className="block font-display text-lg font-bold text-white tracking-wider leading-none uppercase">
                Nav Durga
              </span>
              <span className="block font-sans text-[10px] text-accent tracking-widest font-semibold uppercase mt-0.5 leading-none">
                Construction & Property
              </span>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-7">
            {['About', 'Services', 'Projects', 'Process', 'Reviews', 'Contact'].map((sec) => (
              <button
                key={sec}
                onClick={() => scrollToSection(sec.toLowerCase())}
                className="text-gray-200 hover:text-accent font-sans text-xs font-semibold tracking-wider uppercase transition-colors relative group py-2 cursor-pointer"
              >
                {sec}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-accent group-hover:w-full transition-all duration-300" />
              </button>
            ))}
          </div>

          {/* Action Call buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:08809872029"
              className="px-4 py-2 rounded-sm bg-white/10 hover:bg-white/15 text-white font-sans text-[11px] font-bold uppercase tracking-wider transition-colors inline-flex items-center gap-1.5 border border-white/10"
              id="nav-call-btn"
            >
              <Phone className="w-3.5 h-3.5 text-accent" /> Call
            </a>
            <button
              onClick={onOpenConsultation}
              className="px-5 py-2.5 rounded-sm bg-accent hover:bg-accent-light text-primary font-sans text-[11px] font-extrabold uppercase tracking-widest transition-all shadow-md cursor-pointer hover:shadow-accent/20"
              id="nav-action-consultation"
            >
              Consult Free
            </button>
          </div>

          {/* Mobile menu trigger */}
          <div className="lg:hidden flex items-center gap-2">
            <a
              href="tel:08809872029"
              className="sm:hidden p-2 rounded-sm bg-white/10 text-accent transition-colors"
              aria-label="Direct Call Hotkey"
            >
              <Phone className="w-5 h-5" />
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-sm text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Toggle menu"
              id="nav-hamburger-toggle"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer/Overlay */}
      <div
        className={`fixed inset-0 top-[88px] sm:top-[76px] bg-primary z-30 transform transition-transform duration-300 lg:hidden shadow-inner ${
          mobileMenuOpen ? 'translate-x-0' : 'translate-x-full'
        }`}
        id="mobile-drawer-menu"
      >
        <div className="p-6 space-y-6 flex flex-col justify-between h-[calc(100vh-140px)] overflow-y-auto blueprint-grid pointer-events-auto">
          {/* Navigation Links inside Mobile Drawer */}
          <div className="space-y-4">
            <p className="text-[10px] font-bold text-accent uppercase tracking-widest border-b border-white/5 pb-2">
              Browse Company Profile
            </p>
            {['About', 'Services', 'Projects', 'Process', 'Reviews', 'Contact'].map((sec) => (
              <button
                key={sec}
                onClick={() => scrollToSection(sec.toLowerCase())}
                className="w-full text-left py-2.5 text-white hover:text-accent font-display text-lg font-bold transition-all flex items-center justify-between border-b border-white/5 cursor-pointer"
              >
                <span>{sec}</span>
                <span className="text-xs text-accent">❯</span>
              </button>
            ))}
          </div>

          {/* Mobile CTAs */}
          <div className="bg-primary-light/80 p-5 rounded-sm border border-white/10 space-y-3.5 text-left">
            <h4 className="text-white font-display font-semibold text-sm">Need local assistance in Patna?</h4>
            <p className="text-xs text-gray-300">
              Talk directly with chief architect / prime land consultant nearby Hasanpura Main Road.
            </p>
            <div className="grid grid-cols-2 gap-2 pb-2">
              <a
                href="tel:08809872029"
                className="flex items-center justify-center gap-1.5 py-3 rounded-sm bg-white/10 text-white font-sans text-xs font-bold uppercase tracking-wider transition-all"
              >
                <Phone className="w-3.5 h-3.5 text-accent" /> Call Agent
              </a>
              <a
                href="https://wa.me/918809872029?text=Hello%20Nav%20Durga%20Construction,%20I'd%20like%20to%20know%20more%20about%20your%20services."
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-1.5 py-3 rounded-sm bg-[#25D366] text-white font-sans text-xs font-bold uppercase tracking-wider transition-all shadow-md"
              >
                <MessageSquare className="w-3.5 h-3.5" /> WhatsApp
              </a>
            </div>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenConsultation();
              }}
              className="w-full bg-accent hover:bg-accent-light text-primary font-bold py-3.5 rounded-sm text-xs uppercase tracking-widest text-center transition-all shadow-md cursor-pointer font-mono"
              id="mobile-nav-book-consult-btn"
            >
              Book Free Site Visit
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
