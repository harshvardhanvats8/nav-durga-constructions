import React from 'react';
import { MapPin, Phone, Mail, Clock, Compass, Navigation } from 'lucide-react';

export default function Location() {
  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden" id="contact-location">
      {/* Structural theme blueprints */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.25] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 text-left">
        
        {/* Title Content */}
        <div className="max-w-3xl space-y-4 mb-16">
          <span className="text-xs font-bold text-accent uppercase tracking-widest font-mono block">
            ✦ Physically Visit Our Office
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-primary uppercase tracking-tight">
            Meet Our Experts Today
          </h2>
          <div className="h-1 w-24 bg-accent" />
          <p className="text-sm text-secondary font-sans font-light max-w-xl">
            We love in-person consultations. Visit our Patna corporate branch to view our live structural material samples, floor models, and vetted plotting layouts.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-stretch" id="location-matrix-container">
          
          {/* Left Column: Office specifications Details */}
          <div className="lg:col-span-5 bg-primary text-white p-8 rounded-sm flex flex-col justify-between space-y-8 relative shadow-lg border border-white/5" id="location-cards-left">
            <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-2xl pointer-events-none" />
            
            <div className="space-y-6">
              <span className="inline-flex items-center gap-1 text-[10px] uppercase font-bold text-accent tracking-widest font-mono">
                <Compass className="w-3.5 h-3.5 animate-spin-slow" /> Head Office Patna
              </span>
              
              <div className="space-y-4">
                <h3 className="text-xl font-display font-black uppercase text-white tracking-wide">
                  Nav Durga Construction
                </h3>
                <p className="text-xs text-gray-300 leading-relaxed font-light">
                  Our chief structural surveyors, plotting developers, and legal property draftspersons are available daily at the Beur main branch.
                </p>
              </div>

              {/* Address detail list */}
              <div className="space-y-4.5 pt-4 border-t border-white/10" id="office-physical-data">
                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-sm bg-accent/15 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5 animate-none">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-mono uppercase font-bold">Office Address</span>
                    <span className="text-xs text-gray-100 font-medium font-sans">
                      Hasanpura Main Road, Beur, Patna, Bihar 800032
                    </span>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-sm bg-accent/15 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5 animate-none">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-mono uppercase font-bold">Direct Caller hotline</span>
                    <a href="tel:08809872029" className="text-xs text-accent font-bold font-sans hover:underline">
                      088098 72029
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="w-8 h-8 rounded-sm bg-accent/15 border border-accent/20 flex items-center justify-center text-accent shrink-0 mt-0.5 animate-none">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="block text-[10px] text-gray-400 font-mono uppercase font-bold">Consultation Hours</span>
                    <span className="text-xs text-gray-100 font-medium font-sans">
                      10:00 AM - 08:00 PM <span className="text-accent">(Monday - Saturday)</span>
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Quick directions helper */}
            <div className="pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="text-left">
                <span className="block text-[10px] text-gray-400 uppercase font-mono font-bold">Nearest Landmark</span>
                <span className="text-xs text-white font-medium">Near Hasanpura Power Station</span>
              </div>
              
              <a
                href="https://maps.google.com/?q=Hasanpura+Main+Road,+Beur,+Patna,+Bihar+800032"
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-5 py-3 rounded-sm bg-accent text-primary font-mono font-extrabold text-[11px] uppercase tracking-widest inline-flex items-center justify-center gap-1.5 shrink-0 transition-transform hover:scale-[1.02] shadow"
                id="gmap-navigation-btn"
              >
                <Navigation className="w-3.5 h-3.5" /> Navigate
              </a>
            </div>

          </div>

          {/* Right Column: Google Maps embed iframe elements */}
          <div className="lg:col-span-7 bg-gray-150 rounded-sm overflow-hidden min-h-[380px] shadow-inner relative border border-gray-200">
            {/* Embedded interactive Beur Patna maps */}
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14397.669818816766!2d85.08643765!3d25.557761400000003!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39ed57ebd0db98bf%3A0xc6cb1e83dcbd16a1!2sBeur%2C%20Patna%2C%20Bihar!5e0!3m2!1sen!2sin!4v1717820000000!5m2!1sen!2sin"
              title="Nav Durga Construction Google Office Location Map"
              width="100%"
              height="100%"
              className="border-0 absolute inset-0 select-none pointer-events-auto"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              id="google-maps-location-frame"
            />
          </div>

        </div>

      </div>
    </section>
  );
}
