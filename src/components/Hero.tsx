import React from 'react';
import { motion } from 'motion/react';
import { Compass, Phone, Star, Shield, Users, ArrowUpRight, HelpCircle } from 'lucide-react';

interface HeroProps {
  onOpenConsultation: () => void;
}

export default function Hero({ onOpenConsultation }: HeroProps) {
  return (
    <section 
      className="relative min-h-screen pt-32 pb-20 flex items-center bg-primary overflow-hidden" 
      id="hero-section-block"
    >
      {/* 1. Immersive Architectural Blueprint Line Graphic + Ambient Overlays */}
      <div className="absolute inset-0 blueprint-grid opacity-30 pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-64 bg-linear-to-t from-primary/100 via-primary/50 to-transparent pointer-events-none" />
      
      {/* 2. Abstract Geometric Blueprint Accent Box (Tech-Forward Architecture feel) */}
      <div className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full border border-accent/10 pointer-events-none flex items-center justify-center animate-spin-slow">
        <div className="w-[450px] h-[450px] rounded-full border border-dashed border-accent/5" />
        <div className="w-[300px] h-[300px] rounded-full border border-accent/20" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 z-10 w-full">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column - Core Pitch Deck */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            
            {/* Live Trust Ribbon */}
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-sm bg-[#F0F4F8] border-l-4 border-accent text-accent text-xs font-semibold tracking-wider uppercase font-sans"
            >
              <span className="flex items-center text-accent gap-0.5">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-3.5 h-3.5 fill-current" />
                ))}
              </span>
              <span className="font-bold text-primary">4.9★ Rated (221+ Google Reviews)</span>
            </motion.div>

            {/* Core Prominent Headline */}
            <div className="space-y-4">
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-3xl sm:text-4xl md:text-5xl lg:text-5xl xl:text-6xl font-display font-black text-white leading-tight tracking-tight uppercase"
              >
                Building <span className="text-accent">Trust.</span> <br />
                Designing Spaces. <br />
                Delivering Excellence in Patna.
              </motion.h1>

              {/* Subheadline Context */}
              <motion.p
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="text-sm sm:text-base text-gray-300 font-sans leading-relaxed max-w-2xl font-light"
              >
                Nav Durga Construction is a trusted name in construction, architecture, and property dealing services across Patna, Bihar. We design, build, and deliver quality custom structures and litigation-free Prime properties with complete architectural transparency.
              </motion.p>
            </div>

            {/* Premium Interactive Call-to-Actions */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row gap-3.5 sm:items-center"
              id="hero-actions-container"
            >
              <button
                onClick={onOpenConsultation}
                className="px-8 py-4 rounded-sm bg-accent hover:bg-accent-light text-primary font-sans font-extrabold text-xs uppercase tracking-widest transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer active:scale-95 duration-150 group"
                id="hero-book-consult-cta"
              >
                Book Free Consultation
                <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              <a
                href="tel:08809872029"
                className="px-7 py-4 rounded-sm bg-primary-light hover:bg-primary-light/80 text-white font-sans font-bold text-xs uppercase tracking-wider transition-all border border-white/15 flex items-center justify-center gap-2 cursor-pointer"
                id="hero-call-experts-cta"
              >
                <Phone className="w-4 h-4 text-accent" /> Call Our Experts
              </a>
            </motion.div>

            {/* Horizontal Trust badges block with actual details */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-white/10"
              id="hero-trust-attributes"
            >
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <Star className="w-5 h-5 fill-accent" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold font-display uppercase tracking-wider">4.9★ Google Trusted</h4>
                  <p className="text-gray-400 text-[10px] sm:text-[11px] font-sans">221+ Verified Reviews</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <Users className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold font-display uppercase tracking-wider">Expert Civil Team</h4>
                  <p className="text-gray-400 text-[10px] sm:text-[11px] font-sans">Licensed Architects & Engineers</p>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent shrink-0">
                  <Shield className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-white text-xs font-bold font-display uppercase tracking-wider">Litigation Free</h4>
                  <p className="text-gray-400 text-[10px] sm:text-[11px] font-sans">No-Dispute Land Deals</p>
                </div>
              </div>
            </motion.div>

          </div>

          {/* Right Column - Premium Construction Parallax Visual Element */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative rounded-sm overflow-hidden aspect-[4/5] max-w-md mx-auto shadow-2xl border border-white/10"
              id="hero-image-visual-block"
            >
              {/* Image with overlay */}
              <img 
                src="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=700&q=80" 
                alt="Modern House Construction & Architectural Blueprints" 
                className="w-full h-full object-cover shrink-0 select-none object-center"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-linear-to-t from-[#0A2A43] via-transparent to-black/25" />

              {/* Floating Blueprint overlay tag */}
              <div className="absolute top-4 left-4 bg-primary/95 backdrop-blur-md px-3.5 py-1.5 rounded-sm border border-accent/25 flex items-center gap-2 shadow-lg">
                <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-pulse" />
                <span className="text-[10px] font-sans uppercase font-bold text-gray-200 tracking-wider font-mono">Live Site: Beur Link Road</span>
              </div>

              {/* Floating Construction metrics block */}
              <div className="absolute bottom-6 inset-x-6 bg-primary/95 backdrop-blur-md p-5 rounded-sm border border-white/10 shadow-xl space-y-3">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-[10px] text-accent font-bold uppercase tracking-widest font-sans">Premium Contractor</p>
                    <h3 className="text-white font-display font-extrabold text-base uppercase">NAV DURGA</h3>
                  </div>
                  <Compass className="w-8 h-8 text-accent animate-spin-slow" />
                </div>
                <div className="grid grid-cols-2 gap-4 text-left border-t border-white/10 pt-3">
                  <div>
                    <span className="block text-[10px] text-gray-400 font-sans uppercase">Quality Grade</span>
                    <span className="block text-xs font-bold text-white uppercase tracking-wider">Grade-A Guaranteed</span>
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-sans uppercase">Local Presence</span>
                    <span className="block text-xs font-bold text-accent uppercase tracking-wider">PMC Sanctioned</span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Secondary tiny accent element */}
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-accent/20 rounded-lg blur-3xl -z-10" />
            <div className="absolute top-12 -right-6 w-40 h-40 bg-accent/15 rounded-lg blur-3xl -z-10" />
          </div>

        </div>
      </div>
    </section>
  );
}
