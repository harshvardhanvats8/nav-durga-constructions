import React from 'react';
import { motion } from 'motion/react';
import { Target, Users, HardHat, Hammer, ShieldCheck, Landmark } from 'lucide-react';
import constructionExcellence from '../assets/images/construction_excellence_1780898730933.png';

export default function About() {
  const USP_ITEMS = [
    {
      icon: HardHat,
      title: 'Experienced Civil Experts',
      desc: 'Our construction project team features licensed structrual engineers and skilled supervisors dedicated to grade-A build metrics.'
    },
    {
      icon: ShieldCheck,
      title: 'Transparent Local Dealings',
      desc: 'Zero legal disputes. We conduct clear, vetted property matchmaking with precise mutation history and registry vetting.'
    },
    {
      icon: Target,
      title: 'On-Time Project Delivery',
      desc: 'Milestone-based project management with formal penalty declarations to ensure your dream building stays on schedule.'
    },
    {
      icon: Hammer,
      title: 'Vastu & PMC Compliant Plans',
      desc: 'Traditional Vastu principles blended with modern PMC building codes for flawless residential and flat approvals in Patna.'
    }
  ];

  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden" id="about">
      {/* Background blueprint grid overlay for styling */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.25] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Brand Representation */}
          <div className="lg:col-span-5 relative">
            <div className="relative max-w-sm sm:max-w-md mx-auto">
              {/* Outer decorative box */}
              <div className="absolute -top-4 -left-4 w-full h-full border-2 border-accent rounded-sm -z-10" />

              {/* Core Image card */}
              <div className="bg-primary p-2.5 rounded-sm shadow-xl">
                <img 
                  src={constructionExcellence} 
                  alt="Senior civil engineer analyzing blueprint layout" 
                  className="w-full h-auto rounded-sm object-cover aspect-[4/5]"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Floating trust statistics indicator */}
              <div className="absolute -right-4 -bottom-4 bg-accent p-4 py-4 rounded-sm text-primary font-display flex flex-col justify-center shadow-lg border border-accent/20">
                <span className="text-3xl font-black leading-none">12+</span>
                <span className="text-[10px] uppercase font-sans font-bold tracking-wider text-primary-light mt-1">Yrs Continuous Excellence</span>
              </div>
            </div>
          </div>

          {/* Right Column: Brand narrative text */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-left">
            <div className="space-y-3">
              <span className="text-xs font-bold text-accent uppercase tracking-widest font-sans block">
                ✦ Established Patna Builders & Consultants
              </span>
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-primary uppercase leading-tight">
                Your Trusted Partner in Construction & Real Estate
              </h2>
              <div className="h-1 w-24 bg-accent" />
            </div>

            <div className="space-y-4 text-sm sm:text-base text-secondary leading-relaxed font-light">
              <p>
                <b>Nav Durga Construction</b> is a leading Patna-based construction, architecture, and property consulting company offering reliable, customer-centric services. We specialize in residential home construction, legal property transacting, commercial planning, and high-end interior designs.
              </p>
              <p>
                Whether you want to build your dream home near <b>Beur</b>, secure a high-valuation plot on <b>Bailey Road</b>, or design a modern, vastu-compliant architectural map, our experienced workers and transparent dealings guarantee absolute peace of mind.
              </p>
            </div>

            {/* Grid of Key USP items with custom icons */}
            <div className="grid sm:grid-cols-2 gap-6 pt-4 border-t border-gray-100">
              {USP_ITEMS.map((item, index) => {
                const IconComponent = item.icon;
                return (
                  <div key={index} className="flex gap-3.5" id={`usp-item-${index}`}>
                    <div className="w-10 h-10 rounded-sm bg-primary text-accent flex items-center justify-center shrink-0 border border-primary-light">
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-sm text-primary uppercase tracking-wide">
                        {item.title}
                      </h4>
                      <p className="text-xs text-secondary mt-1 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
            
          </div>

        </div>
      </div>
    </section>
  );
}
