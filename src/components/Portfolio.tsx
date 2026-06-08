import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Eye, MapPin, Layers, CheckSquare, Plus, X } from 'lucide-react';
import { PROJECTS } from '../data';
import { Project } from '../types';

export default function Portfolio() {
  const [filter, setFilter] = useState<'All' | 'Completed' | 'Ongoing' | 'Upcoming'>('All');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const filteredProjects = filter === 'All'
    ? PROJECTS
    : PROJECTS.filter(p => p.status === filter);

  return (
    <section className="py-20 sm:py-24 bg-white relative overflow-hidden" id="projects">
      {/* Structural visual theme lines */}
      <div className="absolute inset-x-0 top-0 h-px bg-gray-100" />
      <div className="absolute inset-0 blueprint-grid opacity-[0.25] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10">
        
        {/* Section Title header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16 text-left">
          <div className="space-y-3">
            <span className="text-xs font-bold text-accent uppercase tracking-widest font-sans block">
              ✦ Showcasing Engineering Precision
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-black text-primary uppercase tracking-tight">
              Featured Projects & Sites
            </h2>
            <div className="h-1 w-24 bg-accent" />
            <p className="text-sm text-secondary font-sans font-light max-w-xl">
              Take a tour of our landmark duplex villas, high-grade apartment framing, and completed interior architectural plans across prime Patna locations.
            </p>
          </div>

          {/* Quick status tabs filter */}
          <div className="flex flex-wrap gap-1 bg-gray-100/80 p-1.5 rounded-sm border border-gray-200" id="portfolio-filters-list">
            {(['All', 'Completed', 'Ongoing', 'Upcoming'] as const).map(tab => (
              <button
                key={tab}
                onClick={() => setFilter(tab)}
                className={`px-4 py-2 rounded-sm font-sans text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                  filter === tab
                    ? 'bg-primary text-white shadow-sm'
                    : 'text-secondary hover:text-primary hover:bg-gray-200'
                }`}
                id={`portfolio-filter-${tab}`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Bento Grid layout */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8" id="portfolio-project-grid">
          {filteredProjects.map((proj, index) => (
            <motion.div
              layout
              key={proj.id}
              onClick={() => setSelectedProject(proj)}
              className="group cursor-pointer bg-gray-50 rounded-sm overflow-hidden shadow-sm border border-gray-200 hover:shadow-md transition-all duration-300 flex flex-col h-full text-left"
              id={`portfolio-project-card-${proj.id}`}
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-gray-200 shrink-0">
                {/* Product Image */}
                <img 
                  src={proj.imageUrl} 
                  alt={proj.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 select-none"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
                
                {/* Floating dark shadow gradient overlay */}
                <div className="absolute inset-0 bg-linear-to-t from-primary/95 via-transparent to-black/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <div className="text-center p-4">
                    <div className="w-10 h-10 rounded-sm bg-accent text-primary flex items-center justify-center mx-auto mb-2 shadow-lg scale-90 group-hover:scale-100 transition-transform duration-300">
                      <Eye className="w-5 h-5" />
                    </div>
                    <span className="text-[10px] text-accent uppercase tracking-widest font-bold">View Structural Layout</span>
                  </div>
                </div>

                {/* Status Indicator Badge on corner */}
                <span className={`absolute top-3 left-3 px-2.5 py-1 text-[10px] uppercase font-bold tracking-wider rounded-sm text-white shadow-sm font-sans ${
                  proj.status === 'Completed' ? 'bg-green-600' :
                  proj.status === 'Ongoing' ? 'bg-amber-600' : 'bg-blue-600'
                }`}>
                  {proj.status}
                </span>

                {/* Project Specs badge (Size) on right bottom */}
                {proj.size && (
                  <span className="absolute bottom-3 right-3 px-2.5 py-1 text-[10px] font-mono bg-primary/80 backdrop-blur-md text-gray-200 rounded-sm border border-white/10">
                    {proj.size}
                  </span>
                )}
              </div>

              {/* Title Card layout details */}
              <div className="p-5 flex-grow flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-[10px] font-sans font-bold text-accent uppercase tracking-wider block">
                    {proj.category}
                  </span>
                  <h3 className="font-display font-bold text-base text-primary uppercase leading-tight group-hover:text-accent transition-colors">
                    {proj.title}
                  </h3>
                  <p className="text-secondary text-xs font-light line-clamp-2">
                    {proj.description}
                  </p>
                </div>

                {/* Local Area specification */}
                <div className="flex items-center gap-1.5 pt-3 border-t border-gray-100 mt-4 text-[11px] text-gray-500">
                  <MapPin className="w-3.5 h-3.5 text-accent shrink-0" />
                  <span className="font-sans font-medium">{proj.location}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dynamic Light Overlay/Modal for Project Zoom */}
        <AnimatePresence>
          {selectedProject && (
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedProject(null)}
                className="fixed inset-0 bg-[#0A2A43]/85 backdrop-blur-xs"
                id="portfolio-project-details-overlay"
              />

              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                className="relative w-full max-w-2xl bg-white rounded-sm shadow-2xl overflow-hidden z-10 border border-gray-200 text-left flex flex-col"
                id="portfolio-project-details-content"
              >
                {/* Top header decoration line */}
                <div className="h-1 bg-accent w-full" />
                <button
                  onClick={() => setSelectedProject(null)}
                  className="absolute top-4 right-4 p-1.5 rounded-sm bg-primary/85 text-white hover:bg-primary transition-colors cursor-pointer"
                  aria-label="Close project modal"
                  id="portfolio-details-close-btn"
                >
                  <X className="w-4 h-4" />
                </button>

                {/* Big Portfolio Photo */}
                <div className="aspect-[16/9] w-full bg-gray-200 relative">
                  <img 
                    src={selectedProject.imageUrl} 
                    alt={selectedProject.title} 
                    className="w-full h-full object-cover select-none"
                    referrerPolicy="no-referrer"
                  />
                  
                  {/* Floating Specs Label */}
                  <div className="absolute bottom-4 left-4 bg-primary/90 px-3.5 py-1.5 rounded-sm border border-white/5 text-xs text-white uppercase tracking-wider font-semibold font-sans">
                    {selectedProject.location}
                  </div>
                </div>

                <div className="p-6 md:p-8 space-y-4">
                  <div className="flex flex-wrap justify-between items-start gap-4">
                    <div>
                      <span className="text-xs font-bold text-accent uppercase tracking-widest font-sans">
                        {selectedProject.category} ✦ {selectedProject.status}
                      </span>
                      <h3 className="text-xl md:text-2xl font-display font-black text-primary uppercase leading-tight mt-1">
                        {selectedProject.title}
                      </h3>
                    </div>
                    {selectedProject.size && (
                      <div className="bg-gray-100 p-2.5 rounded-sm text-right shrink-0">
                        <span className="block text-[10px] text-gray-500 font-sans uppercase">Total Area Size</span>
                        <span className="block font-mono font-bold text-sm text-primary">{selectedProject.size}</span>
                      </div>
                    )}
                  </div>

                  <p className="text-sm text-secondary font-sans leading-relaxed font-light pt-2 border-t border-gray-100">
                    {selectedProject.description}
                  </p>

                  <div className="bg-primary/5 p-4 rounded-sm flex items-center justify-between gap-4">
                    <span className="text-xs font-medium text-primary">Interested in constructing a similar property?</span>
                    <button
                      onClick={() => {
                        setSelectedProject(null);
                        // Trigger general consultation callback or trigger focus on lead form
                        const contactSec = document.getElementById('contact');
                        if (contactSec) contactSec.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className="px-4.5 py-2 rounded-sm bg-primary text-accent hover:bg-primary-light font-sans text-xs font-bold uppercase tracking-wider cursor-pointer"
                    >
                      Book Free Assessment
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
