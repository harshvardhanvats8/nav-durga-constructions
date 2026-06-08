import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { FileText, ArrowRight, ShieldCheck, Star } from 'lucide-react';
import { SERVICES } from '../data';
import { Service } from '../types';

interface ServicesProps {
  onSelectService: (serviceTitle: string) => void;
}

type TabType = 'all' | 'construction' | 'property' | 'architecture';

export default function Services({ onSelectService }: ServicesProps) {
  const [activeTab, setActiveTab] = useState<TabType>('all');

  const tabs: { value: TabType; label: string }[] = [
    { value: 'all', label: 'All Services' },
    { value: 'construction', label: 'Construction' },
    { value: 'property', label: 'Property & Land' },
    { value: 'architecture', label: 'Architecture & Design' }
  ];

  const filteredServices = activeTab === 'all' 
    ? SERVICES 
    : SERVICES.filter(s => s.category === activeTab);

  return (
    <section className="py-20 sm:py-24 bg-bg-base relative overflow-hidden" id="services">
      {/* Structural visual cues: Blueprint gird aligned in off-white area */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.22] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider bg-primary/5 text-primary-light border border-primary/10">
            Professional Engineering & Real Estate
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-primary uppercase tracking-tight">
            Our Core Specializations
          </h2>
          <div className="h-1 w-24 bg-accent mx-auto" />
          <p className="text-sm sm:text-base text-secondary font-sans font-light max-w-2xl mx-auto">
            Nav Durga Construction is a professional, end-to-end service company in Patna. We combine robust civil construction standards with vetted property consulting and Vastu architecture.
          </p>
        </div>

        {/* Categories Tab Selector with active indicator */}
        <div className="flex flex-wrap justify-center items-center gap-1.5 sm:gap-2.5 max-w-4xl mx-auto mb-12" id="services-tabs-container">
          {tabs.map(tb => (
            <button
              key={tb.value}
              onClick={() => setActiveTab(tb.value)}
              className={`px-4 sm:px-6 py-2.5 sm:py-3 rounded-sm font-sans text-xs sm:text-xs font-bold uppercase tracking-wider transition-all duration-200 cursor-pointer ${
                activeTab === tb.value 
                  ? 'bg-primary text-accent shadow-md border-t-2 border-accent' 
                  : 'bg-white hover:bg-gray-100 text-primary border border-gray-200'
              }`}
              id={`service-tab-${tb.value}`}
            >
              {tb.label}
            </button>
          ))}
        </div>

        {/* Dynamic Service Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8" id="services-cards-grid">
          <AnimatePresence mode="popLayout">
            {filteredServices.map((srv, index) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.98, y: 15 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.98, y: 15 }}
                transition={{ duration: 0.4 }}
                key={srv.id}
                className="bg-white rounded-sm overflow-hidden border border-gray-200 shadow-sm hover:shadow-md transition-all duration-300 flex flex-col h-full group text-left"
                id={`service-card-${srv.id}`}
              >
                {/* Product Image preview */}
                <div className="relative aspect-[16/10] overflow-hidden bg-gray-200 shrink-0">
                  <img 
                    src={srv.imageUrl} 
                    alt={srv.title} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                  {/* Category Stamp label */}
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 text-[10px] font-bold text-primary bg-accent rounded-sm uppercase tracking-wider shadow-sm">
                    {srv.category}
                  </span>
                </div>

                {/* Card Content block */}
                <div className="p-6 flex flex-col justify-between flex-grow space-y-4">
                  <div className="space-y-2.5">
                    <h3 className="font-display font-extrabold text-base sm:text-lg text-primary uppercase group-hover:text-accent transition-colors duration-200 leading-tight">
                      {srv.title}
                    </h3>
                    <p className="text-secondary text-xs sm:text-xs leading-relaxed font-light line-clamp-3">
                      {srv.shortDesc}
                    </p>
                    
                    {/* Item list features bullet */}
                    <ul className="space-y-1.5 pt-2 border-t border-gray-100 font-sans">
                      {srv.features.map((feat, fIdx) => (
                        <li key={fIdx} className="flex items-start gap-2 text-[11px] text-primary">
                          <span className="w-1.5 h-1.5 bg-accent shrink-0 mt-1.5" />
                          <span className="leading-snug">{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Immediate Book call to action */}
                  <div className="pt-4 mt-auto">
                    <button
                      onClick={() => onSelectService(srv.title)}
                      className="w-full bg-primary hover:bg-primary-light text-white group-hover:bg-accent group-hover:text-primary py-3 px-4 rounded-sm font-sans text-xs font-bold uppercase tracking-wider transition-all duration-300 flex items-center justify-center gap-1.5 cursor-pointer shadow-sm"
                      id={`services-instant-cta-${srv.id}`}
                    >
                      <span>Inquire / Get Quote</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Low Margin conversions note */}
        <div className="bg-primary hover:bg-primary-light transition-colors p-6 sm:p-8 rounded-sm border border-white/10 shadow-lg mt-12 text-center sm:text-left flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="space-y-1.5">
            <h4 className="text-white font-display font-bold text-sm uppercase tracking-wide">
              Not sure which RERA project fits your budget?
            </h4>
            <p className="text-gray-300 font-sans text-xs">
              We provide localized custom feasibility advisory & site verification visits inside Patna. No visiting fee.
            </p>
          </div>
          <button
            onClick={() => onSelectService('General Project Consultation')}
            className="px-6 py-3.5 rounded-sm bg-accent text-primary font-sans font-extrabold text-[11px] uppercase tracking-widest cursor-pointer hover:bg-accent-light shrink-0 transition-all shadow-md"
            id="services-section-help-call-cta"
          >
            Ask Our Architects
          </button>
        </div>

      </div>
    </section>
  );
}
