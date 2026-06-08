import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Stats from './components/Stats';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Testimonials from './components/Testimonials';
import Process from './components/Process';
import LeadGenerator from './components/LeadGenerator';
import Location from './components/Location';
import Footer from './components/Footer';
import StickyCTA from './components/StickyCTA';
import ConsultationModal from './components/ConsultationModal';
import AdminPanel from './components/AdminPanel';
import { Compass, HelpCircle, PhoneCall, CheckCircle2, MessageSquare } from 'lucide-react';

export default function App() {
  const [isConsultationOpen, setIsConsultationOpen] = useState(false);
  const [isAdminOpen, setIsAdminOpen] = useState(false);
  const [selectedServicePreset, setSelectedServicePreset] = useState('');
  const [successBanner, setSuccessBanner] = useState(false);

  const handleOpenConsultation = (serviceTitle: string = '') => {
    setSelectedServicePreset(serviceTitle);
    setIsConsultationOpen(true);
  };

  const handleLeadSuccess = () => {
    setSuccessBanner(true);
    setTimeout(() => {
      setSuccessBanner(false);
    }, 5000);
  };

  return (
    <div className="bg-bg-base font-sans min-h-screen text-primary selection:bg-accent/40 antialiased" id="app-root-container">
      
      {/* 1. Header Navigation Bar */}
      <Navbar 
        onOpenConsultation={() => handleOpenConsultation('')} 
        onOpenAdmin={() => setIsAdminOpen(true)} 
      />

      {/* Leads success toast on top header */}
      {successBanner && (
        <div className="fixed top-24 left-1/2 -translate-x-1/2 z-50 animate-bounce">
          <div className="bg-green-600 text-white px-6 py-3 rounded-sm shadow-2xl flex items-center gap-2 text-xs uppercase tracking-wider font-extrabold font-mono border border-green-700">
            <CheckCircle2 className="w-5 h-5" />
            <span>Consultation Request Sent Successfully!</span>
          </div>
        </div>
      )}

      {/* 2. Hero Presentation Block */}
      <Hero onOpenConsultation={() => handleOpenConsultation('')} />

      {/* 3. About Company and Trust factors */}
      <About />

      {/* 4. Achievements Counters and Metrics */}
      <Stats />

      {/* 5. Core Specializations Catalogue */}
      <Services onSelectService={(title) => handleOpenConsultation(title)} />

      {/* 6. Featured Architectural Projects */}
      <Portfolio />

      {/* 7. Timeline of Steps and Handover Procedures */}
      <Process />

      {/* 8. Happy Client Reviews and Testimonials slider */}
      <Testimonials />

      {/* 9. Direct Leads intake form & estimation generator */}
      <LeadGenerator 
        onSuccess={handleLeadSuccess} 
        selectedServicePreset={selectedServicePreset}
        onClearPreset={() => setSelectedServicePreset('')}
      />

      {/* 10. Map GPS coordinates Location details block */}
      <Location />

      {/* 11. Footer legal disclaimers and navigation summary */}
      <Footer 
        onOpenConsultation={() => handleOpenConsultation('')} 
        onOpenAdmin={() => setIsAdminOpen(true)} 
      />

      {/* 12. Floating WhatsApp and Consultation trigger widgets for Mobile */}
      <StickyCTA onOpenConsultation={() => handleOpenConsultation('Mobile Quick Call')} />

      {/* 13. Consultation Booking dialog box */}
      <ConsultationModal 
        isOpen={isConsultationOpen} 
        onClose={() => setIsConsultationOpen(false)} 
        initialService={selectedServicePreset}
      />

      {/* 14. Admin Database Portal Sidebar */}
      <AdminPanel 
        isOpen={isAdminOpen} 
        onClose={() => setIsAdminOpen(false)} 
      />

    </div>
  );
}
