import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Search, Compass, Edit3, ShieldAlert, KeyRound, ArrowRight } from 'lucide-react';

export default function Process() {
  const [activeStep, setActiveStep] = useState(0);

  const STEPS = [
    {
      num: '01',
      icon: Search,
      title: 'Consultation & Requirements',
      desc: 'We map out your vision, plot coordinates, budget bounds, and custom aesthetic expectations (Vastu layout support, flat sizes) in Patna.'
    },
    {
      num: '02',
      icon: Compass,
      title: 'Comprehensive Site Visit',
      desc: 'Our civil team visits Hasanpura, Beur, etc. to evaluate soil cohesion, check boundary coordinates, and verify property titles or RERA paperwork.'
    },
    {
      num: '03',
      icon: Edit3,
      title: 'Design & Budget Approval',
      desc: 'We draft initial Vastu-friendly 3D architectural floorplans and present an upfront, itemized budget structure with zero hidden costs.'
    },
    {
      num: '04',
      icon: ShieldAlert,
      title: 'Structured Execution',
      desc: 'Our skilled workforce starts soil excavation, lay grade-A RCC foundations, and raise masonry with rigorous quality check intervals.'
    },
    {
      num: '05',
      icon: KeyRound,
      title: 'Handoff & Support',
      desc: 'Walk through your beautiful finished home or plot boundaries with legal documents, mutation certifications, and lifetime structural support.'
    }
  ];

  return (
    <section className="py-20 sm:py-24 bg-bg-base relative overflow-hidden" id="process">
      {/* Structural Blueprint Grid overlay */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.25] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 text-left">
        
        {/* Section Heading */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest font-sans block">
            ✦ Smooth, Hassle-Free Journey
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-primary uppercase tracking-tight">
            Our Structural Process Flow
          </h2>
          <div className="h-1 w-24 bg-accent" />
          <p className="text-sm text-secondary font-sans font-light max-w-xl">
            Building a concrete house or securing a plot in Bihar shouldn’t be stressful. We follow a highly systematic, transparent workflow.
          </p>
        </div>

        {/* Desktop Progress Stepper row (Horizontal) */}
        <div className="hidden lg:grid grid-cols-5 gap-4 relative mb-12" id="desktop-process-row">
          {/* Progress timeline link line */}
          <div className="absolute top-[28px] left-[10%] right-[10%] h-0.5 bg-gray-200 -z-10" />

          {STEPS.map((st, sIdx) => {
            const StepIcon = st.icon;
            const isSelected = activeStep === sIdx;
            return (
              <div 
                key={sIdx}
                onClick={() => setActiveStep(sIdx)}
                className={`relative group cursor-pointer text-center p-4 rounded-sm transition-all duration-300 ${
                  isSelected ? 'bg-primary border border-primary-light shadow-lg scale-105' : 'bg-white hover:bg-gray-50 border border-gray-150'
                }`}
                id={`desktop-step-btn-${sIdx}`}
              >
                {/* Visual Number Stamp */}
                <span className={`absolute -top-3 left-1/2 -translate-x-1/2 text-[10px] font-sans font-black tracking-widest px-2.5 py-0.5 rounded-sm border ${
                  isSelected ? 'bg-accent text-primary border-accent' : 'bg-gray-100 text-gray-500 border-gray-200'
                }`}>
                  STEP {st.num}
                </span>

                {/* Circle Icon replaced with box */}
                <div className={`w-14 h-14 rounded-sm mx-auto flex items-center justify-center transition-all duration-300 mb-4 ${
                  isSelected ? 'bg-accent text-primary' : 'bg-primary/5 text-primary'
                }`}>
                  <StepIcon className="w-6 h-6" />
                </div>

                <h4 className={`font-display font-bold text-xs uppercase tracking-wide leading-tight ${
                  isSelected ? 'text-white' : 'text-primary'
                }`}>
                  {st.title}
                </h4>
              </div>
            );
          })}
        </div>

        {/* Selected Step Deep Dive layout (Bento Box style) */}
        <div className="bg-primary hover:bg-primary-light transition-all shadow-xl p-8 rounded-sm relative mb-12" id="selected-step-details-panel">
          <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-sm blur-xl pointer-events-none" />
          
          {/* Desktop & Mobile deep-dive sync based on click */}
          <div className="grid md:grid-cols-12 gap-8 items-center text-left">
            <div className="md:col-span-8 space-y-4">
              <span className="inline-flex items-center gap-1.5 text-accent text-xs font-black uppercase font-mono tracking-widest">
                STAGE {STEPS[activeStep].num} ✦ DEEP DIVE PROCESS
              </span>
              <h3 className="text-2xl font-display font-black text-white uppercase leading-tight">
                {STEPS[activeStep].title}
              </h3>
              <p className="text-sm text-gray-300 leading-relaxed font-light">
                {STEPS[activeStep].desc}
              </p>
              
              {/* Vetted validation metrics of the stage */}
              <div className="grid grid-cols-2 gap-4 pb-1 border-t border-white/10 pt-4 text-xs font-sans text-gray-400">
                <div>
                  <span className="block text-accent font-bold uppercase tracking-wider text-[10px]">What we deliver</span>
                  <span>Fully documented files & agreements</span>
                </div>
                <div>
                  <span className="block text-accent font-bold uppercase tracking-wider text-[10px]">Estimated timeline</span>
                  <span>Variable depending on plot sizes</span>
                </div>
              </div>
            </div>

            <div className="md:col-span-4 flex justify-center">
              <div className="w-24 h-24 rounded-sm bg-accent/10 border border-accent/25 flex items-center justify-center text-accent animate-pulse">
                {/* Large step icon matching active selection */}
                {React.createElement(STEPS[activeStep].icon, { className: 'w-12 h-12' })}
              </div>
            </div>
          </div>
        </div>

        {/* Mobile vertical pathway list (Hidden on Desktop) */}
        <div className="lg:hidden space-y-4" id="mobile-vertical-timeline-steps">
          <p className="text-[10px] font-bold text-accent uppercase tracking-widest mb-1 pl-1">
            Browse Stages sequentially (Press to view)
          </p>
          {STEPS.map((st, index) => {
            const isSelected = activeStep === index;
            const IconComponent = st.icon;
            return (
              <button
                key={index}
                onClick={() => setActiveStep(index)}
                className={`w-full text-left p-4 rounded-sm border transition-all duration-200 flex gap-4 cursor-pointer ${
                  isSelected ? 'bg-primary border-accent text-white shadow' : 'bg-white border-gray-150 text-primary'
                }`}
                id={`mobile-step-toggle-${index}`}
              >
                <div className={`w-9 h-9 rounded-sm flex items-center justify-center text-xs font-bold uppercase shrink-0 ${
                  isSelected ? 'bg-accent text-primary' : 'bg-gray-100 text-gray-700'
                }`}>
                  {st.num}
                </div>
                <div>
                  <h4 className="font-display font-bold text-sm tracking-wide uppercase leading-tight">
                    {st.title}
                  </h4>
                  <p className={`text-xs mt-1 leading-normal line-clamp-1 ${isSelected ? 'text-gray-300' : 'text-gray-500'}`}>
                    {st.desc}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

      </div>
    </section>
  );
}
