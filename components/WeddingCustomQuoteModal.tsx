"use client";

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Check,
  CheckCircle2,
  Calendar,
  MapPin,
  Users,
  Phone,
  Mail,
  User,
  Loader2,
  MessageCircle,
  AlertCircle
} from 'lucide-react';
import { addQuery } from '@/lib/db';
import { useAuth } from '@/lib/authContext';
import { useCms } from '@/lib/CmsContext';

interface WeddingCustomQuoteModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DAY_OPTIONS = ['1 Day', '2 Days', '3 Days', '4+ Days'];

const SIDE_OPTIONS = ['Bride Side', 'Groom Side', 'Both Sides'];

const EVENT_FUNCTIONS = [
  'Haldi',
  'Mehendi',
  'Sangeet',
  'Wedding Ceremony',
  'Reception',
  'Engagement',
  'Pre-Wedding'
];

const SERVICE_OPTIONS = [
  'Traditional Photography',
  'Candid Photography',
  'Traditional Videography',
  'Cinematic Video / Film',
  'Drone Coverage',
  'Same-Day Edit / Teaser',
  'Instagram Reels',
  'Wedding Album / Photobook',
  'Live Streaming / LED Wall',
  'Pre-Wedding Shoot'
];

const BUDGET_OPTIONS = [
  '₹35,000 – ₹60,000',
  '₹60,000 – ₹1,00,000',
  '₹1,00,000 – ₹1,75,000',
  '₹1,75,000 – ₹2,50,000',
  '₹2,50,000+',
  'Flexible / Not Sure Yet'
];

const GUEST_OPTIONS = ['Under 150', '150 – 300', '300 – 600', '600+'];

export default function WeddingCustomQuoteModal({ isOpen, onClose }: WeddingCustomQuoteModalProps) {
  const { user } = useAuth();
  const { contents } = useCms();

  const [days, setDays] = useState('2 Days');
  const [coverageSide, setCoverageSide] = useState('Both Sides');
  const [selectedEvents, setSelectedEvents] = useState<string[]>(['Wedding Ceremony']);
  const [selectedServices, setSelectedServices] = useState<string[]>([
    'Candid Photography',
    'Traditional Videography',
    'Cinematic Video / Film'
  ]);
  const [budget, setBudget] = useState('₹60,000 – ₹1,00,000');
  const [guests, setGuests] = useState('150 – 300');
  const [weddingDate, setWeddingDate] = useState('');
  const [city, setCity] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [notes, setNotes] = useState('');

  const [error, setError] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const now = new Date();
  const todayStr = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;

  // Prefill from logged-in user
  useEffect(() => {
    if (isOpen && user) {
      if (!name && user.name) setName(user.name);
      if (!email && user.email) setEmail(user.email);
    }
  }, [isOpen, user, name, email]);

  // Escape key & body scroll lock
  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const toggleItem = (
    item: string,
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>
  ) => {
    setter(prev => (prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]));
  };

  const resetAndClose = () => {
    setError('');
    setSubmitted(false);
    onClose();
  };

  const buildSummaryText = () => {
    const lines = [
      '[WEDDING CUSTOM QUOTE REQUEST]',
      `Name: ${name.trim()}`,
      `Phone: ${phone.trim()}`,
      `Email: ${email.trim()}`,
      `Duration: ${days}`,
      `Coverage Side: ${coverageSide}`,
      `Events: ${selectedEvents.join(', ') || 'TBD'}`,
      `Services: ${selectedServices.join(', ') || 'TBD'}`,
      `Tentative Budget: ${budget}`,
      `Expected Guests: ${guests}`,
      `Wedding Date: ${weddingDate || 'TBD'}`,
      `City / Venue: ${city.trim() || 'TBD'}`
    ];
    if (notes.trim()) {
      lines.push(`Additional Notes: ${notes.trim()}`);
    }
    return lines.join('\n');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    if (selectedEvents.length === 0) {
      setError('Please select at least one wedding function to cover.');
      return;
    }
    if (selectedServices.length === 0) {
      setError('Please select at least one service you are interested in.');
      return;
    }
    if (!name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (phone.replace(/\D/g, '').length !== 10) {
      setError('Please enter a valid 10-digit phone / WhatsApp number.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setError('Please enter a valid email address.');
      return;
    }
    if (!city.trim()) {
      setError('Please enter your wedding city or venue.');
      return;
    }

    setSubmitting(true);
    try {
      const summary = buildSummaryText();
      await addQuery({
        name: name.trim(),
        email: email.trim(),
        userEmail: user?.email || email.trim(),
        message: summary
      });

      const safeSummary = summary.replace(/₹/g, 'Rs. ').replace(/–/g, '-');
      const targetUrl = `https://wa.me/${normalizedWhatsapp}?text=${encodeURIComponent(
        `Hello SS Photo & Films!\n\n${safeSummary}`
      )}`;

      setSubmitted(true);

      // Directly open WhatsApp (mobile uses location redirect to avoid popup blockers)
      if (typeof window !== 'undefined') {
        if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent)) {
          window.location.href = targetUrl;
        } else {
          window.open(targetUrl, '_blank', 'noopener,noreferrer');
        }
      }
    } catch (err) {
      console.error('Custom quote error:', err);
      setError('Could not submit your request. Please try again or reach out on WhatsApp.');
    } finally {
      setSubmitting(false);
    }
  };

  const rawWhatsapp = contents?.['contact.whatsapp'] || contents?.['contact.phone'] || '917741083155';
  const whatsappNumber = rawWhatsapp.replace(/\D/g, '') || '917741083155';
  const normalizedWhatsapp = whatsappNumber.length === 10 ? `91${whatsappNumber}` : whatsappNumber;
  const whatsappUrl = `https://wa.me/${normalizedWhatsapp}?text=${encodeURIComponent(
    `Hello SS Photo & Films!\n\n${buildSummaryText().replace(/₹/g, 'Rs. ').replace(/–/g, '-')}`
  )}`;

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          className="fixed inset-0 z-[999] flex items-center justify-center p-3 sm:p-6 font-manrope"
          role="dialog"
          aria-modal="true"
          aria-labelledby="custom-quote-title"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={resetAndClose}
            className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 16 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="relative w-full max-w-3xl max-h-[92vh] bg-[#FAF9F6] rounded-3xl border border-dark/10 shadow-2xl flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-[#F5F2ED] border-b border-dark/10 px-6 sm:px-8 py-5 flex items-start justify-between gap-4 shrink-0">
              <div>
                <h2
                  id="custom-quote-title"
                  className="text-2xl sm:text-3xl font-cinzel font-bold text-dark tracking-wide"
                >
                  Custom Quote<span className="text-gold">.</span>
                </h2>
                <p className="text-xs sm:text-sm text-secondary mt-1">
                  Build your ideal wedding coverage and get a tailored estimate within 24 hours.
                </p>
              </div>
              <button
                type="button"
                onClick={resetAndClose}
                aria-label="Close custom quote form"
                className="p-2 rounded-full bg-white border border-dark/10 text-dark/60 hover:text-dark hover:border-dark/30 transition-colors cursor-pointer shrink-0"
              >
                <X size={18} />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 sm:px-8 py-6">
              {submitted ? (
                <div className="py-8 text-center space-y-6">
                  <div className="w-16 h-16 mx-auto rounded-full bg-dark text-gold flex items-center justify-center shadow-lg">
                    <CheckCircle2 size={34} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-2xl sm:text-3xl font-cinzel font-bold text-dark uppercase tracking-wide">
                      Quote Request Sent<span className="text-gold">.</span>
                    </h3>
                    <p className="text-sm text-secondary max-w-md mx-auto leading-relaxed">
                      Thank you, <span className="font-bold text-dark">{name}</span>. Your details are saved and WhatsApp is opening automatically so you can send your quote directly to our team.
                    </p>
                  </div>

                  {/* Summary Card */}
                  <div className="max-w-lg mx-auto text-left bg-white rounded-2xl border border-dark/10 p-5 space-y-2.5 text-xs">
                    <div className="text-[10px] font-black uppercase tracking-[0.25em] text-gold pb-2 border-b border-dark/5">
                      Your Wedding Summary
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-secondary">Duration & Side</span>
                      <span className="font-bold text-dark text-right">{days} • {coverageSide}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-secondary">Functions</span>
                      <span className="font-bold text-dark text-right">{selectedEvents.join(', ')}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-secondary">Services</span>
                      <span className="font-bold text-dark text-right">{selectedServices.join(', ')}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-secondary">Tentative Budget</span>
                      <span className="font-bold text-dark text-right">{budget}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-secondary">City / Venue</span>
                      <span className="font-bold text-dark text-right">{city}</span>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-2">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-[#25D366] hover:bg-[#1FB858] text-white px-7 py-3.5 rounded-xl text-[10px] font-black uppercase tracking-[0.25em] transition-all shadow-md"
                    >
                      <MessageCircle size={15} />
                      <span>Open WhatsApp Again</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetAndClose}
                      className="w-full sm:w-auto glass-btn-dark px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.25em] transition-all cursor-pointer"
                    >
                      Back to Services
                    </button>
                  </div>
                </div>
              ) : (
                <form id="wedding-custom-quote-form" onSubmit={handleSubmit} className="space-y-7">
                  {/* Section 1: Duration & Coverage Side */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-black text-secondary uppercase tracking-[0.25em] block">
                        How Many Days?
                      </label>
                      <div className="grid grid-cols-2 gap-2">
                        {DAY_OPTIONS.map(option => {
                          const active = days === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setDays(option)}
                              className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#424340] text-white border-[#424340] shadow-sm'
                                  : 'bg-white text-dark border-dark/10 hover:border-gold'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <label className="text-[10px] font-black text-secondary uppercase tracking-[0.25em] block">
                        Coverage Side
                      </label>
                      <div className="flex flex-col gap-2">
                        {SIDE_OPTIONS.map(option => {
                          const active = coverageSide === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setCoverageSide(option)}
                              className={`px-4 py-2 rounded-xl border text-xs font-bold text-left flex items-center justify-between transition-all cursor-pointer ${
                                active
                                  ? 'bg-gold/15 text-dark border-gold shadow-sm'
                                  : 'bg-white text-dark border-dark/10 hover:border-gold/50'
                              }`}
                            >
                              <span>{option}</span>
                              {active && <Check size={14} className="text-[#9A6B2F]" />}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Section 2: Wedding Functions */}
                  <div className="space-y-2.5 pt-5 border-t border-dark/10">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-black text-secondary uppercase tracking-[0.25em]">
                        Functions to Cover
                      </label>
                      <span className="text-[10px] text-secondary/70 font-medium">Select all that apply</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {EVENT_FUNCTIONS.map(ev => {
                        const active = selectedEvents.includes(ev);
                        return (
                          <button
                            key={ev}
                            type="button"
                            onClick={() => toggleItem(ev, selectedEvents, setSelectedEvents)}
                            className={`px-3.5 py-2 rounded-xl border text-xs font-bold inline-flex items-center gap-1.5 transition-all cursor-pointer ${
                              active
                                ? 'bg-[#424340] text-white border-[#424340] shadow-sm'
                                : 'bg-white text-dark border-dark/10 hover:border-gold'
                            }`}
                          >
                            {active && <Check size={12} className="text-gold" />}
                            <span>{ev}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section 3: Services Required */}
                  <div className="space-y-2.5 pt-5 border-t border-dark/10">
                    <div className="flex items-center justify-between">
                      <label className="text-[10px] font-black text-secondary uppercase tracking-[0.25em]">
                        Services You Need
                      </label>
                      <span className="text-[10px] text-secondary/70 font-medium">
                        {selectedServices.length} selected
                      </span>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                      {SERVICE_OPTIONS.map(service => {
                        const active = selectedServices.includes(service);
                        return (
                          <button
                            key={service}
                            type="button"
                            onClick={() => toggleItem(service, selectedServices, setSelectedServices)}
                            className={`px-4 py-3 rounded-xl border text-xs font-bold text-left flex items-center gap-3 transition-all cursor-pointer ${
                              active
                                ? 'bg-gold/15 border-gold text-dark shadow-sm'
                                : 'bg-white border-dark/10 text-dark hover:border-gold/50'
                            }`}
                          >
                            <div
                              className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${
                                active
                                  ? 'bg-gold border-gold text-white'
                                  : 'border-dark/20 bg-[#FAF9F6]'
                              }`}
                            >
                              {active && <Check size={11} strokeWidth={3} />}
                            </div>
                            <span>{service}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Section 4: Tentative Budget & Guests */}
                  <div className="space-y-5 pt-5 border-t border-dark/10">
                    <div className="space-y-2.5">
                      <label className="text-[10px] font-black text-secondary uppercase tracking-[0.25em] block">
                        Tentative Budget
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                        {BUDGET_OPTIONS.map(option => {
                          const active = budget === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setBudget(option)}
                              className={`px-3 py-2.5 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                                active
                                  ? 'bg-[#424340] text-white border-[#424340] shadow-sm'
                                  : 'bg-white text-dark border-dark/10 hover:border-gold'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="space-y-2.5">
                      <label className="text-[10px] font-black text-secondary uppercase tracking-[0.25em] flex items-center gap-1.5">
                        <Users size={12} />
                        <span>Expected Guest Count</span>
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                        {GUEST_OPTIONS.map(option => {
                          const active = guests === option;
                          return (
                            <button
                              key={option}
                              type="button"
                              onClick={() => setGuests(option)}
                              className={`px-3 py-2 rounded-xl border text-xs font-bold transition-all cursor-pointer ${
                                active
                                  ? 'bg-gold/15 text-dark border-gold shadow-sm'
                                  : 'bg-white text-dark border-dark/10 hover:border-gold/50'
                              }`}
                            >
                              {option}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>

                  {/* Section 5: Date, Venue & Contact Details */}
                  <div className="space-y-4 pt-5 border-t border-dark/10">
                    <label className="text-[10px] font-black text-secondary uppercase tracking-[0.25em] block">
                      Event & Contact Details
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-secondary/80 uppercase tracking-wider">Full Name *</span>
                        <div className="relative">
                          <User size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/30" />
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={e => setName(e.target.value)}
                            placeholder="Your full name"
                            className="w-full bg-white border border-dark/10 focus:border-gold outline-none rounded-xl pl-10 pr-4 py-3 text-xs font-bold text-dark"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-secondary/80 uppercase tracking-wider">WhatsApp / Phone *</span>
                        <div className="relative">
                          <Phone size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/30" />
                          <input
                            type="tel"
                            required
                            value={phone}
                            onChange={e => {
                              const digits = e.target.value.replace(/\D/g, '');
                              if (digits.length <= 10) setPhone(digits);
                            }}
                            placeholder="10-digit mobile number"
                            className="w-full bg-white border border-dark/10 focus:border-gold outline-none rounded-xl pl-10 pr-4 py-3 text-xs font-bold text-dark"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-secondary/80 uppercase tracking-wider">Email Address *</span>
                        <div className="relative">
                          <Mail size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/30" />
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={e => setEmail(e.target.value)}
                            placeholder="you@example.com"
                            className="w-full bg-white border border-dark/10 focus:border-gold outline-none rounded-xl pl-10 pr-4 py-3 text-xs font-bold text-dark"
                          />
                        </div>
                      </div>

                      <div className="space-y-1">
                        <span className="text-[10px] font-bold text-secondary/80 uppercase tracking-wider">Tentative Wedding Date</span>
                        <div className="relative">
                          <Calendar size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/30" />
                          <input
                            type="date"
                            min={todayStr}
                            value={weddingDate}
                            onChange={e => setWeddingDate(e.target.value)}
                            className="w-full bg-white border border-dark/10 focus:border-gold outline-none rounded-xl pl-10 pr-4 py-3 text-xs font-bold text-dark"
                          />
                        </div>
                      </div>

                      <div className="space-y-1 sm:col-span-2">
                        <span className="text-[10px] font-bold text-secondary/80 uppercase tracking-wider">Wedding City / Venue *</span>
                        <div className="relative">
                          <MapPin size={14} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-dark/30" />
                          <input
                            type="text"
                            required
                            value={city}
                            onChange={e => setCity(e.target.value)}
                            placeholder="e.g. Pune, Mumbai, Nashik or venue name"
                            className="w-full bg-white border border-dark/10 focus:border-gold outline-none rounded-xl pl-10 pr-4 py-3 text-xs font-bold text-dark"
                          />
                        </div>
                      </div>

                      <div className="space-y-1 sm:col-span-2">
                        <span className="text-[10px] font-bold text-secondary/80 uppercase tracking-wider">Additional Notes / Special Requests</span>
                        <textarea
                          rows={3}
                          value={notes}
                          onChange={e => setNotes(e.target.value)}
                          placeholder="Share any timeline details, references, album preferences, or specific requirements..."
                          className="w-full bg-white border border-dark/10 focus:border-gold outline-none rounded-xl px-4 py-3 text-xs font-medium text-dark resize-none"
                        />
                      </div>
                    </div>
                  </div>

                  {error && (
                    <div className="flex items-center gap-2 p-3.5 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs font-bold">
                      <AlertCircle size={15} className="shrink-0" />
                      <span>{error}</span>
                    </div>
                  )}
                </form>
              )}
            </div>

            {/* Footer Action Bar */}
            {!submitted && (
              <div className="bg-[#F5F2ED] border-t border-dark/10 px-6 sm:px-8 py-4 flex flex-col sm:flex-row items-center justify-between gap-3 shrink-0">
                <p className="text-[11px] text-secondary text-center sm:text-left">
                  No payment required now &bull; Free customized quote
                </p>
                <div className="flex items-center gap-3 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={resetAndClose}
                    className="px-5 py-3 rounded-xl text-[10px] font-bold uppercase tracking-[0.25em] text-secondary hover:text-dark transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    form="wedding-custom-quote-form"
                    disabled={submitting}
                    className="flex-1 sm:flex-none glass-btn-dark px-8 py-3.5 rounded-full text-[10px] font-black uppercase tracking-[0.3em] inline-flex items-center justify-center gap-2 transition-all duration-500 relative overflow-hidden group disabled:opacity-60 cursor-pointer"
                  >
                    {submitting ? (
                      <>
                        <Loader2 size={14} className="animate-spin relative z-10" />
                        <span className="relative z-10">Submitting...</span>
                      </>
                    ) : (
                      <span className="relative z-10">Request Custom Quote</span>
                    )}
                    <div className="absolute top-0 -left-full w-full h-full bg-white/10 skew-x-[45deg] group-hover:left-[200%] transition-all duration-1000 z-0" />
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
