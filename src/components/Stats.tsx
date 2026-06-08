import React from 'react';
import { Award, CheckCircle, Smile, Landmark, Star, ShieldCheck } from 'lucide-react';

export default function Stats() {
  const STATS_ITEMS = [
    {
      icon: CheckCircle,
      val: '221+',
      title: 'Structural Handovers',
      desc: 'Completed modern houses & apartments in Patna.'
    },
    {
      icon: Smile,
      val: '4.9★',
      title: 'Google Rating Stars',
      desc: 'Highly rated by 221+ property clients.'
    },
    {
      icon: Award,
      val: '12+',
      title: 'Years in Patna',
      desc: 'Continuously building structural durability.'
    },
    {
      icon: Landmark,
      val: '25+',
      title: 'Vetted Land Deals',
      desc: 'Dispute-free properties successfully registered.'
    }
  ];

  return (
    <section className="bg-primary py-12 sm:py-16 relative overflow-hidden" id="stats-dashboard">
      {/* Structural decoration: Blueprint Grid and Gold spotlights */}
      <div className="absolute inset-0 blueprint-grid opacity-25 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-accent/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 w-full">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 text-center" id="stats-grid-container">
          {STATS_ITEMS.map((st, idx) => {
            const Icon = st.icon;
            return (
              <div 
                key={idx} 
                className="bg-primary-light/40 border border-white/10 p-6 rounded-sm hover:bg-primary-light/60 transition-colors relative group"
                id={`stat-card-${idx}`}
              >
                {/* Structural border visualizer */}
                <span className="absolute top-0 right-0 w-3 h-3 border-t border-r border-accent/20 group-hover:border-accent transition-colors" />
                <span className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-accent/20 group-hover:border-accent transition-colors" />

                <div className="mx-auto w-10 h-10 rounded-sm bg-accent/10 border border-accent/20 flex items-center justify-center text-accent mb-4">
                  <Icon className="w-5 h-5" />
                </div>
                
                <h3 className="text-2xl sm:text-3xl md:text-4xl font-display font-black text-white leading-none">
                  {st.val}
                </h3>
                <h4 className="text-accent text-xs font-bold font-display uppercase tracking-wider mt-2.5">
                  {st.title}
                </h4>
                <p className="text-[11px] text-gray-400 mt-1 sm:mt-1.5 font-sans leading-relaxed">
                  {st.desc}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
