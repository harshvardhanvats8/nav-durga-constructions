import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Users, Database, Trash2, ToggleLeft, CheckCircle2, Play, Plus, RefreshCw, PhoneForwarded } from 'lucide-react';
import { LeadSubmission } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function AdminPanel({ isOpen, onClose }: AdminPanelProps) {
  const [submissions, setSubmissions] = useState<LeadSubmission[]>([]);

  // Reload inquiries list
  const loadInquiries = () => {
    const listStr = localStorage.getItem('navdurga_inquiries');
    if (listStr) {
      try {
        setSubmissions(JSON.parse(listStr));
      } catch (e) {
        console.error(e);
      }
    } else {
      setSubmissions([]);
    }
  };

  useEffect(() => {
    if (isOpen) {
      loadInquiries();
    }
  }, [isOpen]);

  // Listen to custom renewal events
  useEffect(() => {
    const handleNewInquiry = () => {
      loadInquiries();
    };
    window.addEventListener('navdurga_new_inquiry', handleNewInquiry);
    return () => window.removeEventListener('navdurga_new_inquiry', handleNewInquiry);
  }, []);

  const handleUpdateStatus = (id: string, newStatus: 'new' | 'contacted' | 'resolved') => {
    const updated = submissions.map(sub => {
      if (sub.id === id) {
        return { ...sub, status: newStatus };
      }
      return sub;
    });
    setSubmissions(updated);
    localStorage.setItem('navdurga_inquiries', JSON.stringify(updated));
  };

  const handleDeleteLead = (id: string) => {
    const remaining = submissions.filter(s => s.id !== id);
    setSubmissions(remaining);
    localStorage.setItem('navdurga_inquiries', JSON.stringify(remaining));
  };

  const handleSeedDemoleads = () => {
    const mockLeads: LeadSubmission[] = [
      {
        id: 'L-7241',
        timestamp: new Date(Date.now() - 3600000 * 2).toLocaleString(),
        name: 'Manoj Kumar Bajpayee',
        phone: '9884210745',
        service: 'Residential Building Construction',
        budget: '₹35 - ₹75 Lakhs',
        message: 'Looking to start G+2 house planning on my plot at Hasanpura.',
        status: 'new'
      },
      {
        id: 'L-6192',
        timestamp: new Date(Date.now() - 3600000 * 12).toLocaleString(),
        name: 'Sunita Pathak',
        phone: '8704251140',
        service: 'Property Buying & Selling',
        budget: '₹75 Lakhs - ₹1.5 Crore',
        message: 'Need a litigation-free 3BHK deluxe flat near Ashiana Nagar or Gola Road.',
        status: 'contacted'
      },
      {
        id: 'L-8321',
        timestamp: new Date(Date.now() - 3600000 * 24).toLocaleString(),
        name: 'Dr. Rajiv Ranjan Sharan',
        phone: '9431420955',
        service: 'Architectural Planning & 3D Elevations',
        budget: 'Under ₹15 Lakhs',
        message: 'Need custom hospital OPD layout map with premium interior recommendations.',
        status: 'resolved'
      }
    ];

    setSubmissions(mockLeads);
    localStorage.setItem('navdurga_inquiries', JSON.stringify(mockLeads));
  };

  const handleClearAll = () => {
    if (window.confirm('Are you sure you want to clear all inquiries?')) {
      localStorage.removeItem('navdurga_inquiries');
      setSubmissions([]);
    }
  };

  const serviceCounts = submissions.reduce((acc, lead) => {
    const s = lead.service || 'General';
    acc[s] = (acc[s] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden flex justify-end">
          {/* Overlay background */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#0A2A43]/70 backdrop-blur-xs"
            id="admin-panel-overlay"
          />

          {/* Sliding Drawer Container */}
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'tween', duration: 0.35 }}
            className="relative w-full max-w-2xl bg-white shadow-2xl h-full flex flex-col z-10 text-left border-l border-gray-200 blueprint-grid"
            id="admin-panel-container"
          >
            {/* Design header lines */}
            <div className="h-1 w-full bg-accent" />

            {/* Header */}
            <div className="p-6 border-b border-gray-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="w-10 h-10 rounded-sm bg-primary text-accent flex items-center justify-center">
                  <Database className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-lg font-display font-black text-primary uppercase">
                    Inquiry Database
                  </h3>
                  <p className="text-[10px] text-secondary font-medium uppercase tracking-wider font-mono">
                    Nav Durga live lead pipeline
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                className="p-1.5 rounded-sm hover:bg-gray-100 text-secondary hover:text-primary transition-colors cursor-pointer"
                id="admin-close-btn"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Active Submissions List inside Drawer body */}
            <div className="p-6 overflow-y-auto flex-grow space-y-6">
              
              {/* Category charts metrics overview */}
              {submissions.length > 0 && (
                <div className="bg-gray-50 border border-gray-200 rounded-sm p-4 grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                  <div className="p-2 bg-white rounded-sm border border-gray-150">
                    <span className="block text-gray-500 text-[10px] uppercase font-mono font-bold">Active Leads</span>
                    <span className="block text-lg font-bold font-mono text-primary">{submissions.length}</span>
                  </div>
                  <div className="p-2 bg-white rounded-sm border border-gray-150">
                    <span className="block text-gray-500 text-[10px] uppercase font-mono font-bold">Pending Contacts</span>
                    <span className="block text-lg font-bold font-mono text-amber-600">
                      {submissions.filter(s => s.status === 'new').length}
                    </span>
                  </div>
                  <div className="p-2 bg-white rounded-sm border border-gray-150 col-span-2 md:col-span-1">
                    <span className="block text-gray-500 text-[10px] uppercase font-mono font-bold">Resolved</span>
                    <span className="block text-lg font-bold font-mono text-green-600">
                      {submissions.filter(s => s.status === 'resolved').length}
                    </span>
                  </div>
                </div>
              )}

              {/* Main Table view */}
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-primary uppercase tracking-widest font-mono">
                    Form Submissions List
                  </h4>
                  {submissions.length > 0 && (
                    <button
                      onClick={handleClearAll}
                      className="text-[10px] text-red-500 hover:text-red-600 font-bold uppercase transition-colors cursor-pointer flex items-center gap-1"
                    >
                      <Trash2 className="w-3 h-3" /> Clear Leads
                    </button>
                  )}
                </div>

                {submissions.length === 0 ? (
                  <div className="text-center py-16 border-2 border-dashed border-gray-200 rounded-sm bg-gray-50/50 space-y-4">
                    <Users className="w-12 h-12 text-gray-300 mx-auto" />
                    <div className="space-y-1">
                      <p className="text-sm font-semibold text-primary">No submissions registered yet</p>
                      <p className="text-xs text-secondary max-w-xs mx-auto">
                        Your submit logs on the website contact forms are processed securely in local memory.
                      </p>
                    </div>

                    <div className="pt-2">
                      <button
                        onClick={handleSeedDemoleads}
                        className="px-4 py-2 bg-primary hover:bg-primary-light text-accent rounded-sm font-mono text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer inline-flex items-center gap-1 shadow-sm"
                        id="seed-demo-leads-btn"
                      >
                        <RefreshCw className="w-3.5 h-3.5" /> Seed Vetted Patna Demo Leads
                      </button>
                    </div>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {submissions.map((sub) => (
                      <div 
                        key={sub.id} 
                        className={`p-4 rounded-sm border transition-all duration-150 ${
                          sub.status === 'new' ? 'bg-amber-50/20 border-amber-200' :
                          sub.status === 'contacted' ? 'bg-blue-50/10 border-blue-150' : 'bg-gray-50/40 border-gray-150'
                        }`}
                        id={`admin-lead-card-${sub.id}`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <span className="text-[10px] font-mono text-gray-400 block">{sub.timestamp} ✦ ID: {sub.id}</span>
                            <h5 className="font-display font-bold text-sm text-primary uppercase mt-0.5">{sub.name}</h5>
                            
                            <div className="mt-2.5 space-y-1 text-xs">
                              <p className="text-primary font-medium">
                                📞 Mobile: <a href={`tel:${sub.phone}`} className="text-accent underline font-mono font-bold hover:text-accent-light">{sub.phone}</a>
                              </p>
                              <p className="text-primary">
                                ⚡ Service: <b>{sub.service}</b>
                              </p>
                              <p className="text-primary">
                                💰 Budget: <b>{sub.budget}</b>
                              </p>
                              {sub.message && (
                                <p className="text-gray-500 italic bg-white/60 p-2.5 rounded-sm border border-gray-100 mt-2 text-[11px] leading-relaxed font-sans">
                                  " {sub.message} "
                                </p>
                              )}
                            </div>
                          </div>

                          {/* Action drop buttons */}
                          <div className="flex flex-col gap-1.5 shrink-0">
                            {/* Pending button state */}
                            <button
                              onClick={() => handleUpdateStatus(sub.id, 'contacted')}
                              className={`px-2 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-sm border text-center transition-all cursor-pointer font-mono ${
                                sub.status === 'contacted' 
                                  ? 'bg-blue-600 text-white border-blue-600' 
                                  : 'bg-white hover:bg-gray-50 text-blue-600 border-blue-200'
                              }`}
                              title="Mark as Contacted"
                            >
                              Contacted
                            </button>

                            {/* Resolved button state */}
                            <button
                              onClick={() => handleUpdateStatus(sub.id, 'resolved')}
                              className={`px-2 py-1 text-[10px] font-semibold uppercase tracking-wider rounded-sm border text-center transition-all cursor-pointer font-mono ${
                                sub.status === 'resolved'
                                  ? 'bg-green-600 text-white border-green-600'
                                  : 'bg-white hover:bg-gray-50 text-green-600 border-green-200'
                              }`}
                              title="Resolve Lead State"
                            >
                              Resolved
                            </button>

                            {/* Delete specific lead */}
                            <button
                              onClick={() => handleDeleteLead(sub.id)}
                              className="px-2 py-1 bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 rounded-sm text-xs transition-all flex items-center justify-center gap-1 cursor-pointer"
                              title="Delete Record"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

            {/* Footer */}
            <div className="bg-gray-50 p-4 border-t border-gray-100 text-center text-[10px] font-medium text-gray-500 uppercase tracking-wider">
              Secure Local Sandbox Portal. Zero External Tracking.
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
