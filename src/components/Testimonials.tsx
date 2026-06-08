import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Star, MessageSquare, ArrowLeft, ArrowRight, Plus, Check, MapPin, Sparkles } from 'lucide-react';
import { TESTIMONIALS } from '../data';
import { Testimonial } from '../types';

export default function Testimonials() {
  const [list, setList] = useState<Testimonial[]>(TESTIMONIALS);
  const [activeIndex, setActiveIndex] = useState(0);

  // Leave a review state variables
  const [showForm, setShowForm] = useState(false);
  const [newName, setNewName] = useState('');
  const [newLocation, setNewLocation] = useState('Patna, Bihar');
  const [newRole, setNewRole] = useState('Homeowner');
  const [newRating, setNewRating] = useState(5);
  const [newComment, setNewComment] = useState('');
  const [formSuccess, setFormSuccess] = useState(false);

  // Load reviews from localstorage on mount
  useEffect(() => {
    const cached = localStorage.getItem('navdurga_reviews');
    if (cached) {
      try {
        setList(JSON.parse(cached));
      } catch (e) {
        console.error(e);
      }
    }
  }, []);

  const handleNext = () => {
    setActiveIndex(prev => (prev === list.length - 1 ? 0 : prev + 1));
  };

  const handlePrev = () => {
    setActiveIndex(prev => (prev === 0 ? list.length - 1 : prev - 1));
  };

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newComment.trim()) return;

    const newObj: Testimonial = {
      id: 'rev-' + Date.now(),
      name: newName,
      role: newRole || 'Homeowner',
      location: newLocation || 'Patna',
      rating: newRating,
      comment: newComment,
      date: 'Today'
    };

    const updatedList = [newObj, ...list];
    setList(updatedList);
    localStorage.setItem('navdurga_reviews', JSON.stringify(updatedList));

    setFormSuccess(true);
    setNewName('');
    setNewComment('');
    setActiveIndex(0);

    setTimeout(() => {
      setShowForm(false);
      setFormSuccess(false);
    }, 2000);
  };

  return (
    <section className="py-20 sm:py-24 bg-primary relative overflow-hidden" id="reviews">
      {/* Structural theme blueprints */}
      <div className="absolute inset-0 blueprint-grid opacity-[0.2] pointer-events-none" />
      
      {/* Beautiful yellow spotlight effect for a premium feel */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-accent/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-12 relative z-10 w-full">
        
        {/* Core Header section */}
        <div className="max-w-3xl mx-auto text-center space-y-4 mb-16">
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-sm text-xs font-bold uppercase tracking-wider bg-accent/10 text-accent border border-accent/20 font-mono">
            Real Customer Voices From Patna
          </span>
          <h2 className="text-3xl sm:text-4xl font-display font-black text-white uppercase tracking-tight">
            Loved By Homeowners & Real Estate Buyers
          </h2>
          <div className="h-1 w-24 bg-accent mx-auto" />
          <p className="text-sm text-gray-300 font-sans font-light max-w-xl mx-auto leading-relaxed">
            Discover how we manage high-end duplex constructions, structural layouts, and RERA property advisory for Bihar clients.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Testimonial visual block & navigation */}
          <div className="lg:col-span-8 flex flex-col justify-center text-left space-y-6">
            <div className="relative min-h-[260px] bg-primary-light/40 border border-white/5 p-6 sm:p-10 rounded-sm shadow-xl flex flex-col justify-between" id="active-testimonial-panel">
              {/* Giant quote watermark */}
              <span className="absolute top-4 right-8 font-sans text-accent/10 text-8xl font-black select-none pointer-events-none leading-none">
                “
              </span>

              {/* Animate review slide */}
              <div className="space-y-4">
                <div className="flex items-center gap-1.5">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      className={`w-4 h-4 ${
                        i < list[activeIndex]?.rating ? 'text-accent fill-accent' : 'text-gray-600'
                      }`} 
                    />
                  ))}
                  <span className="text-xs text-accent font-semibold ml-1 bg-accent/15 px-2 py-0.5 rounded-sm uppercase font-mono">
                    Verified
                  </span>
                </div>

                <blockquote className="text-base sm:text-lg md:text-xl text-gray-100 font-display font-medium tracking-wide leading-relaxed italic">
                  "{list[activeIndex]?.comment}"
                </blockquote>
              </div>

              {/* Author Info */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-6 border-t border-white/10 mt-6 shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-sm bg-accent/20 border border-accent flex items-center justify-center text-accent text-sm font-extrabold uppercase font-display shrink-0 shadow-md">
                    {list[activeIndex]?.name.charAt(0)}
                  </div>
                  <div className="text-left">
                    <h4 className="text-white font-display font-extrabold text-sm uppercase leading-tight">{list[activeIndex]?.name}</h4>
                    <p className="text-gray-400 text-xs mt-0.5">{list[activeIndex]?.role}</p>
                  </div>
                </div>

                {/* Location indicator stamp */}
                <div className="flex items-center gap-1 text-[11px] text-accent font-mono bg-accent/10 px-3 py-1.5 rounded-sm border border-accent/15 shrink-0 uppercase tracking-wider font-semibold">
                  <MapPin className="w-3.5 h-3.5" />
                  <span>{list[activeIndex]?.location}</span>
                </div>
              </div>
            </div>

            {/* Slider Navigation controls & count Indicator */}
            <div className="flex items-center justify-between pt-2">
              <span className="font-mono text-xs text-gray-400">
                Showing <b className="text-accent">{activeIndex + 1}</b> of <b>{list.length}</b> customer stories
              </span>
              <div className="flex gap-2">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 rounded-sm border border-white/15 bg-primary-light/50 hover:bg-primary-light text-white flex items-center justify-center transition-colors cursor-pointer shadow"
                  aria-label="Previous Testimonial"
                  id="testimonial-prev-btn"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 rounded-sm border border-white/15 bg-primary-light/50 hover:bg-primary-light text-white flex items-center justify-center transition-colors cursor-pointer shadow"
                  aria-label="Next Testimonial"
                  id="testimonial-next-btn"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: CTA or write customer experience block */}
          <div className="lg:col-span-4 bg-primary-light/30 border border-white/10 p-6 sm:p-8 rounded-sm flex flex-col justify-between text-left space-y-4">
            <div className="space-y-2">
              <span className="text-[10px] uppercase font-bold text-accent tracking-widest font-mono flex items-center gap-1.5">
                <Sparkles className="w-3 h-3" /> Share Experience
              </span>
              <h3 className="text-base sm:text-lg font-display font-black text-white uppercase">
                Happy with Nav Durga Construction?
              </h3>
              <p className="text-xs text-gray-300 font-sans leading-relaxed">
                Your feedback supports hundreds of local families in Patna to choose trusted home builders & plot advisors safely.
              </p>
            </div>

            <div className="pt-2">
              {!showForm ? (
                <button
                  onClick={() => setShowForm(true)}
                  className="w-full bg-accent hover:bg-accent-light text-primary font-bold py-3 px-4 rounded-sm text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-all shadow-md cursor-pointer"
                  id="testimonial-open-review-form"
                >
                  <Plus className="w-4 h-4" /> Post Your Review
                </button>
              ) : (
                <form onSubmit={handleAddReview} className="space-y-3" id="testimonial-review-submit-form">
                  {/* Name Input */}
                  <div>
                    <input
                      required
                      type="text"
                      className="w-full px-3.5 py-2 text-xs bg-primary border border-white/15 rounded-sm text-white focus:outline-none focus:border-accent"
                      placeholder="Your Full Name (e.g. Anand Sinha)"
                      value={newName}
                      onChange={e => setNewName(e.target.value)}
                    />
                  </div>
                  {/* Location & Role Grid */}
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      className="w-full px-3.5 py-2 text-xs bg-primary border border-white/15 rounded-sm text-white focus:outline-none focus:border-accent"
                      placeholder="Patna Locality"
                      value={newLocation}
                      onChange={e => setNewLocation(e.target.value)}
                    />
                    <select
                      className="w-full px-3.5 py-2 text-xs bg-primary border border-white/15 rounded-sm text-white focus:outline-none focus:border-accent"
                      value={newRating}
                      onChange={e => setNewRating(parseInt(e.target.value))}
                    >
                      <option value="5">⭐⭐⭐⭐⭐ (5/5)</option>
                      <option value="4">⭐⭐⭐⭐ (4/5)</option>
                      <option value="3">⭐⭐⭐ (3/5)</option>
                    </select>
                  </div>
                  {/* Message Input */}
                  <div>
                    <textarea
                      required
                      rows={2}
                      className="w-full px-3.5 py-2 text-xs bg-primary border border-white/15 rounded-sm text-white focus:outline-none"
                      placeholder="Comment about services or plots..."
                      value={newComment}
                      onChange={e => setNewComment(e.target.value)}
                    />
                  </div>
                  
                  {/* Buttons */}
                  <div className="flex gap-2 justify-end">
                    <button
                      type="button"
                      onClick={() => setShowForm(false)}
                      className="px-3 py-2 text-[10px] uppercase font-bold text-gray-300 hover:text-white transition-colors cursor-pointer font-mono"
                      id="close-review-form-btn"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-[10px] bg-accent hover:bg-accent-light text-primary font-bold uppercase rounded-sm tracking-wider flex items-center gap-1 cursor-pointer font-mono"
                      id="submit-review-form-btn"
                    >
                      {formSuccess ? <Check className="w-3.5 h-3.5" /> : 'Publish'}
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Standard metrics list link */}
            <div className="border-t border-white/5 pt-4 text-center">
              <span className="text-[10px] text-gray-400 font-sans block">
                Average Rating: <b>4.9 / 5.0</b> based on 221+ physical surveys.
              </span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
