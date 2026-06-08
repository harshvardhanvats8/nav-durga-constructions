import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Calendar, MessageSquare, PhoneCall, Sparkles, Building, IndianRupee, HeartHandshake } from 'lucide-react';
import { InquiryFormData } from '../types';

interface LeadGeneratorProps {
  onSuccess: () => void;
  selectedServicePreset?: string;
  onClearPreset?: () => void;
}

export default function LeadGenerator({ onSuccess, selectedServicePreset = '', onClearPreset }: LeadGeneratorProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    service: selectedServicePreset,
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<InquiryFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showToast, setShowToast] = useState(false);

  // Sync preset if it changes from services tab click
  useEffect(() => {
    if (selectedServicePreset) {
      setFormData(prev => ({ ...prev, service: selectedServicePreset }));
    }
  }, [selectedServicePreset]);

  const validate = () => {
    const newErrors: Partial<InquiryFormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Please tell us your name';
    
    const cleanPhone = formData.phone.replace(/[^0-9]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Please tell us your phone number';
    } else if (cleanPhone.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit number';
    }

    if (!formData.service) newErrors.service = 'Please select your target service';
    if (!formData.budget) newErrors.budget = 'Please select your budget parameters';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    setTimeout(() => {
      // Pack into local memory persistence
      const submissionsStr = localStorage.getItem('navdurga_inquiries');
      const submissions = submissionsStr ? JSON.parse(submissionsStr) : [];

      const newEntity = {
        id: 'L-' + Date.now().toString().slice(-6),
        timestamp: new Date().toLocaleString(),
        ...formData,
        status: 'new'
      };

      localStorage.setItem('navdurga_inquiries', JSON.stringify([newEntity, ...submissions]));

      setIsSubmitting(false);
      setShowToast(true);
      onSuccess(); // Triggers parent success alerts

      // Clear layout
      setFormData({
        name: '',
        phone: '',
        service: '',
        budget: '',
        message: ''
      });
      if (onClearPreset) onClearPreset();

      // Trigger redraw of leads list
      window.dispatchEvent(new Event('navdurga_new_inquiry'));
    }, 1200);
  };

  return (
    <section className="py-20 sm:py-24 bg-primary relative overflow-hidden" id="contact">
      {/* Structural decorations: Golden light blur and blueprints */}
      <div className="absolute inset-0 blueprint-grid opacity-25 pointer-events-none" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-40 right-10 w-96 h-96 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        <div className="grid lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column - High Trust Narrative */}
          <div className="lg:col-span-6 space-y-6 sm:space-y-8 text-left">
            <div className="space-y-4">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider bg-accent/15 text-accent border border-accent/20 font-mono">
                <Sparkles className="w-3.5 h-3.5" /> Direct Consultation Panel
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-black text-white uppercase tracking-tight leading-tight">
                Start Your Dream Construction Project Today
              </h2>
              <div className="h-1 w-24 bg-accent" />
              <p className="text-sm sm:text-base text-gray-300 font-sans font-light leading-relaxed">
                Nav Durga Construction delivers transparent estimation files, vastu-centered architectural concepts, and high-cohesion concrete work in Patna. Submit your requirements for a free site assessment and customized quote.
              </p>
            </div>

            {/* Urgency Trigger Panel */}
            <div className="bg-primary-light/40 border border-white/10 p-5 rounded-sm space-y-3.5" id="urgency-trigger-box">
              <div className="flex items-center justify-between">
                <span className="text-[10px] uppercase font-bold text-accent tracking-widest font-mono">
                  🔥 Limited slots remaining
                </span>
                <span className="text-[10px] text-gray-400 bg-white/5 px-2 py-0.5 rounded-sm font-mono">
                  Updated: Today
                </span>
              </div>
              <p className="text-xs text-gray-200 font-sans">
                We are currently accepting only <b>3 structural consultation slots</b> this week in Patna (Bailey Road/Beur areas) to maintain highest supervision standards.
              </p>
              <div className="h-1 text-gray-100 bg-white/10 rounded-sm overflow-hidden">
                <div className="h-full bg-accent rounded-sm w-4/5 animate-pulse" />
              </div>
            </div>

            {/* Bullet Point lists */}
            <div className="space-y-3.5 pt-2 font-sans">
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-sm bg-accent/15 flex items-center justify-center text-accent shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-xs text-gray-300">
                  <b>Free Site Visit Included:</b> No consultation fees for plot boundaries or framing evaluation inside Patna.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-5 h-5 rounded-sm bg-accent/15 flex items-center justify-center text-accent shrink-0 mt-0.5">
                  ✓
                </div>
                <p className="text-xs text-gray-300">
                  <b>RERA & PMC Vetted Layouts:</b> Our maps adhere cleanly to local rules, ensuring simple water & electricity sanction clearances.
                </p>
              </div>
            </div>

            {/* Direct hotline hotline */}
            <div className="flex items-center gap-4 pt-4 border-t border-white/10">
              <span className="text-xs text-gray-400 font-sans">Or speak directly with our core builder:</span>
              <a 
                href="tel:08809872029" 
                className="text-accent hover:text-accent-light font-display font-black text-sm uppercase tracking-wide inline-flex items-center gap-1.5 transition-colors"
                id="contact-hotline-anchor"
              >
                <PhoneCall className="w-4 h-4" /> 088098 72029
              </a>
            </div>
          </div>

          {/* Right Column - Submission form card block */}
          <div className="lg:col-span-6 relative">
            <div className="bg-white p-6 sm:p-10 rounded-sm shadow-xl relative border border-secondary/15 blueprint-grid-accent" id="lead-form-outer">
              
              <div className="text-left space-y-1 mb-6">
                <h3 className="text-xl font-bold font-display text-primary uppercase">
                  Schedule Free Assessment
                </h3>
                <p className="text-[11px] text-secondary">
                  Complete fields to register with our RERA certified Patna desk.
                </p>
              </div>

              {/* Form implementation */}
              <form onSubmit={handleFormSubmit} className="space-y-4 text-left" id="main-lead-form">
                
                {/* Full name input */}
                <div>
                  <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1" htmlFor="lead-name">
                    Your Full Name *
                  </label>
                  <input
                    id="lead-name"
                    required
                    type="text"
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm text-primary text-xs focus:ring-2 focus:ring-accent/30 focus:border-accent focus:outline-none transition-all"
                    placeholder="e.g. Anand Kishor Singh"
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                  />
                  {errors.name && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.name}</p>}
                </div>

                {/* Phone details input */}
                <div>
                  <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1" htmlFor="lead-phone">
                    WhatsApp or Mobile Number *
                  </label>
                  <div className="relative">
                    <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-sans text-xs font-semibold text-secondary">
                      +91
                    </span>
                    <input
                      id="lead-phone"
                      required
                      maxLength={15}
                      type="tel"
                      className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-sm text-primary text-xs focus:ring-2 focus:ring-accent/30 focus:border-accent focus:outline-none transition-all"
                      placeholder="e.g. 88098 72029"
                      value={formData.phone}
                      onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    />
                  </div>
                  {errors.phone && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.phone}</p>}
                </div>

                {/* Services drop down selection */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1" htmlFor="lead-service">
                      Service Selected *
                    </label>
                    <select
                      id="lead-service"
                      required
                      className="w-full px-3.5 py-3 bg-gray-50 border border-gray-200 rounded-sm text-primary text-xs focus:ring-2 focus:ring-accent/30 focus:border-accent focus:outline-none transition-all"
                      value={formData.service}
                      onChange={e => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="">-- Service Type --</option>
                      <option value="Residential Building Construction">Residential Construction</option>
                      <option value="Civil & Commercial Projects">Commercial / Civil Works</option>
                      <option value="Property Buying & Selling">Buy / Sell Real Estate</option>
                      <option value="Land / Plot Consultation">Immediate Plot / Land deal</option>
                      <option value="Architectural & 3D Drafting">Architectural 3D Drafting</option>
                      <option value="Modular Kitchen & false ceilings">False Ceiling & Modular design</option>
                      <option value="Home Renovation & repair">Waterproofing & Renovation</option>
                    </select>
                    {errors.service && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.service}</p>}
                  </div>

                  <div>
                    <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1" htmlFor="lead-budget">
                      Estimated Budget Range *
                    </label>
                    <select
                      id="lead-budget"
                      required
                      className="w-full px-3.5 py-3 bg-gray-50 border border-gray-200 rounded-sm text-primary text-xs focus:ring-2 focus:ring-accent/30 focus:border-accent focus:outline-none transition-all"
                      value={formData.budget}
                      onChange={e => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="">-- Choose Budget --</option>
                      <option value="Under ₹15 Lakhs">Under ₹15 Lakhs</option>
                      <option value="₹15 Lakhs - ₹35 Lakhs">₹15 Lakhs - ₹35 Lakhs</option>
                      <option value="₹35 Lakhs - ₹75 Lakhs">₹35 Lakhs - ₹75 Lakhs</option>
                      <option value="₹75 Lakhs - ₹1.5 Crore">₹75 Lakhs - ₹1.5 Cr</option>
                      <option value="Above ₹1.5 Crore">Above 1.5 Cr</option>
                    </select>
                    {errors.budget && <p className="text-red-500 text-[10px] mt-1 font-semibold">{errors.budget}</p>}
                  </div>
                </div>

                {/* Optional Message text */}
                <div>
                  <label className="block text-[10px] font-bold text-primary uppercase tracking-wider mb-1" htmlFor="lead-message">
                    Describe your plot or house requirements
                  </label>
                  <textarea
                    id="lead-message"
                    rows={2}
                    className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-sm text-primary text-xs focus:ring-2 focus:ring-accent/30 focus:border-accent focus:outline-none transition-all"
                    placeholder="e.g. duplex with 4 bedrooms on Bailey Road, or buying plot land nearby Beur area..."
                    value={formData.message}
                    onChange={e => setFormData({ ...formData, message: e.target.value })}
                  />
                </div>

                {/* Submission core trigger */}
                <div className="pt-2">
                  <button
                    id="main-submission-lead-btn"
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-accent hover:bg-accent-light active:scale-[0.98] text-primary font-sans font-black uppercase text-xs tracking-widest py-3.5 px-6 rounded-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer shadow-md"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                        Generating Estimate...
                      </>
                    ) : (
                      <>
                        Get Free Consultation Plan
                      </>
                    )}
                  </button>
                </div>

                {/* Success alert message */}
                {showToast && (
                  <motion.div
                    initial={{ scale: 0.95, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="p-3.5 bg-green-50 border border-green-200 rounded-sm text-green-800 text-xs text-center font-medium mt-2"
                  >
                    ✓ Proposal Request Logged! We will call you on your mobile.
                  </motion.div>
                )}
              </form>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
