import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Calendar, Phone, ShieldCheck, Sparkles, MessageSquare } from 'lucide-react';
import { InquiryFormData } from '../types';

interface ConsultationModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialService?: string;
}

export default function ConsultationModal({ isOpen, onClose, initialService = '' }: ConsultationModalProps) {
  const [formData, setFormData] = useState<InquiryFormData>({
    name: '',
    phone: '',
    service: initialService,
    budget: '',
    message: ''
  });

  const [errors, setErrors] = useState<Partial<InquiryFormData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setFormData(prev => ({ ...prev, service: initialService || prev.service }));
      setIsSuccess(false);
      setErrors({});
      // Lock scroll
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen, initialService]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [onClose]);

  const validate = () => {
    const newErrors: Partial<InquiryFormData> = {};
    if (!formData.name.trim()) newErrors.name = 'Full Name is required';
    
    // Simple 10-digit phone validation
    const phoneClean = formData.phone.replace(/[^0-9]/g, '');
    if (!formData.phone.trim()) {
      newErrors.phone = 'Phone Number is required';
    } else if (phoneClean.length < 10) {
      newErrors.phone = 'Please enter a valid 10-digit phone number';
    }

    if (!formData.service) newErrors.service = 'Please select a service';
    if (!formData.budget) newErrors.budget = 'Please select a budget range';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);

    // Simulate backend submission after 1 second
    setTimeout(() => {
      // Store in localStorage to make it fully functional!
      const existingSubmissionsStr = localStorage.getItem('navdurga_inquiries');
      const submissions = existingSubmissionsStr ? JSON.parse(existingSubmissionsStr) : [];
      
      const newSubmission = {
        id: 'L-' + Date.now().toString().slice(-6),
        timestamp: new Date().toLocaleString(),
        ...formData,
        status: 'new'
      };

      localStorage.setItem('navdurga_inquiries', JSON.stringify([newSubmission, ...submissions]));
      
      setIsSubmitting(false);
      setIsSuccess(true);
      
      // Reset form
      setFormData({
        name: '',
        phone: '',
        service: '',
        budget: '',
        message: ''
      });

      // Emit custom event to refresh admin panel if open
      window.dispatchEvent(new Event('navdurga_new_inquiry'));
    }, 1000);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
          {/* Overlay mask */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A2A43]/85 backdrop-blur-sm"
            id="modal-overlay"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 15 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 15 }}
            transition={{ type: 'spring', damping: 25, stiffness: 220 }}
            className="relative w-full max-w-lg bg-white rounded-sm shadow-2xl overflow-hidden z-10 border border-secondary/15 blueprint-grid"
            id="modal-container-content"
          >
            {/* Design accents */}
            <div className="h-1 w-full bg-accent" />

            {/* Header */}
            <div className="p-6 pb-4 border-b border-gray-100 flex items-start justify-between">
              <div>
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-sm text-[10px] font-semibold uppercase tracking-wider bg-accent/10 text-accent font-mono mb-1.5 border border-accent/20">
                  <Sparkles className="w-3 h-3" /> Priority Access
                </span>
                <h3 className="text-xl font-bold text-primary font-display flex items-center gap-2">
                  <Calendar className="w-5 h-5 text-accent" /> Book Free Consultation
                </h3>
                <p className="text-xs text-secondary mt-1">
                  Connect with Nav Durga structural experts & property dealers in Patna.
                </p>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-sm text-secondary hover:text-primary hover:bg-gray-100 transition-colors cursor-pointer"
                aria-label="Close modal"
                id="modal-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Form */}
            <div className="p-6">
              {!isSuccess ? (
                <form onSubmit={handleSubmit} className="space-y-4" id="consultation-modal-form text-left">
                  {/* Name field */}
                  <div>
                    <label className="block text-xs font-semibold text-primary uppercase tracking-wide mb-1 text-left" htmlFor="modal-name">
                      Full Name *
                    </label>
                    <input
                      id="modal-name"
                      type="text"
                      className={`w-full px-4 py-2.5 bg-gray-50 border rounded-sm text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all ${
                        errors.name ? 'border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-accent'
                      }`}
                      placeholder="e.g. Ramesh Kumar"
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                    {errors.name && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.name}</p>}
                  </div>

                  {/* Phone field */}
                  <div>
                    <label className="block text-xs font-semibold text-primary uppercase tracking-wide mb-1 text-left" htmlFor="modal-phone">
                      WhatsApp/Phone Number *
                    </label>
                    <div className="relative">
                      <span className="absolute left-3.5 top-1/2 -translate-y-1/2 font-sans text-xs font-semibold text-secondary">
                        +91
                      </span>
                      <input
                        id="modal-phone"
                        type="tel"
                        maxLength={15}
                        className={`w-full pl-12 pr-4 py-2.5 bg-gray-50 border rounded-sm text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all ${
                          errors.phone ? 'border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-accent'
                        }`}
                        placeholder="e.g. 88098 72029"
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    {errors.phone && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.phone}</p>}
                    <p className="text-[10px] text-gray-400 mt-1 flex items-center gap-1">
                      <Phone className="w-2.5 h-2.5 text-accent" /> We will call or message on WhatsApp within 30 minutes.
                    </p>
                  </div>

                  {/* Service type Selection */}
                  <div>
                    <label className="block text-xs font-semibold text-primary uppercase tracking-wide mb-1 text-left" htmlFor="modal-service">
                      Service Needed *
                    </label>
                    <select
                      id="modal-service"
                      className={`w-full px-4 py-2.5 bg-gray-50 border rounded-sm text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all ${
                        errors.service ? 'border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-accent'
                      }`}
                      value={formData.service}
                      onChange={e => setFormData({ ...formData, service: e.target.value })}
                    >
                      <option value="">-- Choose Services --</option>
                      <option value="Residential Building Construction">Residential Building Construction</option>
                      <option value="Commercial Development">Civil & Commercial Construction</option>
                      <option value="Property Buying & Selling">Property Transactions (Bailey Road/Saguna etc.)</option>
                      <option value="Land / Plot Acquisition">Vetted Plot or Land Deal</option>
                      <option value="Architectural Design / 3D Layout">Architectural Maps & 3D elevations</option>
                      <option value="Interior Design & false ceiling">Modular Kitchen & Interior Styling</option>
                      <option value="Structural Repair / Renovation">Renovation & Waterproofing Advice</option>
                    </select>
                    {errors.service && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.service}</p>}
                  </div>

                  {/* Budget Slider selection */}
                  <div>
                    <label className="block text-xs font-semibold text-primary uppercase tracking-wide mb-1 text-left" htmlFor="modal-budget">
                      Estimated Project Budget *
                    </label>
                    <select
                      id="modal-budget"
                      className={`w-full px-4 py-2.5 bg-gray-50 border rounded-sm text-primary text-sm focus:outline-none focus:ring-2 focus:ring-accent/30 transition-all ${
                        errors.budget ? 'border-red-500 bg-red-50/10' : 'border-gray-200 focus:border-accent'
                      }`}
                      value={formData.budget}
                      onChange={e => setFormData({ ...formData, budget: e.target.value })}
                    >
                      <option value="">-- Select Budget Range --</option>
                      <option value="Under ₹15 Lakhs">Under 15 Lakhs (Renovations / Maps)</option>
                      <option value="₹15 - ₹35 Lakhs">₹15 Lakhs - ₹35 Lakhs (Medium Home)</option>
                      <option value="₹35 - ₹75 Lakhs">₹35 Lakhs - ₹75 Lakhs (Premium House / Plot)</option>
                      <option value="₹75 Lakhs - ₹1.5 Crore">₹75 Lakhs - ₹1.5 Crore (Luxury Villa / Commercial)</option>
                      <option value="Above ₹1.5 Crore">Above ₹1.5 Crore (Apartments / Civil land)</option>
                    </select>
                    {errors.budget && <p className="text-red-500 text-[11px] mt-1 font-medium">{errors.budget}</p>}
                  </div>

                  {/* Message (Optional) */}
                  <div>
                    <label className="block text-xs font-semibold text-primary uppercase tracking-wide mb-1 text-left" htmlFor="modal-message">
                      Additional Details (Local Area, Requirements)
                    </label>
                    <textarea
                      id="modal-message"
                      rows={2}
                      className="w-full px-4 py-2.5 bg-gray-50 border border-gray-200 rounded-sm text-primary text-sm focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 transition-all animate-none"
                      placeholder="e.g. Plot size, local neighborhood in Kankarbagh or Bailey Road..."
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    />
                  </div>

                  <div className="pt-2">
                    <button
                      id="modal-submit-button"
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-accent hover:bg-accent-light active:scale-[0.98] text-primary font-bold px-6 py-3 rounded-sm shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer text-sm font-mono"
                    >
                      {isSubmitting ? (
                        <>
                          <div className="w-5 h-5 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                          Processing Structural Quote...
                        </>
                      ) : (
                        <>
                          Request Free Quote & Call Now
                        </>
                      )}
                    </button>
                  </div>
                </form>
              ) : (
                <motion.div
                  initial={{ scale: 0.95, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  className="py-10 text-center space-y-4"
                  id="modal-success-screen"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 bg-green-50 rounded-sm text-green-600 border border-green-100 mx-auto">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h4 className="text-xl font-bold text-primary font-display uppercase tracking-tight">
                    Thank You! Application Submitted
                  </h4>
                  <div className="max-w-xs mx-auto text-xs text-secondary leading-relaxed bg-gray-50 p-4 rounded-sm border border-gray-150 font-sans">
                    <p className="font-semibold text-primary mb-1">Your Enquiry ID: NVD-{(Math.random() * 10000).toFixed(0)}</p>
                    <p>Our senior construction engineer or licensed property dealer in Patna will contact you directly on your mobile within <b>30 minutes</b> with blueprint proposals.</p>
                  </div>
                  <div className="flex flex-col sm:flex-row gap-2.5 justify-center pt-4">
                    <button
                      onClick={onClose}
                      className="px-5 py-2 text-sm bg-primary hover:bg-primary-light text-white rounded-sm transition-colors font-semibold cursor-pointer"
                      id="modal-success-dismiss"
                    >
                      Back to Services
                    </button>
                    <a
                      href="https://wa.me/918809872029?text=Hello%20Nav%20Durga%20Construction%20Patna,%20I%20just%20submitted%20a%20consultation%20form%20for%20a%20construction%20project."
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-5 py-2 text-sm bg-[#25D366] hover:bg-[#20ba56] text-white rounded-sm transition-colors font-semibold inline-flex items-center justify-center gap-1.5 shadow-md"
                      id="modal-success-whatsapp"
                    >
                      <MessageSquare className="w-4 h-4" /> Message on WhatsApp
                    </a>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Footer lock badge */}
            <div className="bg-gray-50 px-6 py-4 border-t border-gray-100 flex items-center justify-center gap-1.5 text-[11px] text-secondary font-medium">
              <ShieldCheck className="w-3.5 h-3.5 text-green-600" />
              Your data is completely confidential. Registered RERA Partners in Bihar.
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
