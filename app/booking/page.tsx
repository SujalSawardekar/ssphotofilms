"use client";

import React, { useState, Suspense, useEffect, useRef } from 'react';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { pricingCategories as DEFAULT_PRICING_CATEGORIES } from '@/lib/mockData';
import { addBooking } from '@/lib/db';
import { isValidFutureDate } from '@/lib/utils';
import { useAuth } from '@/lib/authContext';
import { useCms } from '@/lib/CmsContext';
import { motion, AnimatePresence } from 'framer-motion';
import { indianCities, City } from '@/lib/indianCities';
import { Search, MapPin, ChevronDown, CheckCircle2, AlertCircle, ArrowRight, LayoutDashboard, Home, Box, ShieldCheck } from 'lucide-react';
import { parsePrice, formatPrice } from '@/lib/utils';

function BookingFormContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { user } = useAuth();
  const { services: cmsServices } = useCms();

  const dropdownRef = useRef<HTMLDivElement>(null);

  const preselectedEvent = searchParams.get('event') || 'Wedding';
  const preselectedPackageTitle = searchParams.get('package') || 'BASIC SHOOT';
  const initialBothSide = searchParams.get('bothSide') === 'true';
  const initialReel = searchParams.get('reel') === 'true';

  const pricingCategories = cmsServices && cmsServices.length > 0 ? cmsServices : DEFAULT_PRICING_CATEGORIES;

  // Find the matching package data
  const categoryData = pricingCategories.find((c: any) => c.label.toLowerCase() === preselectedEvent.toLowerCase()) || pricingCategories[0];
  const packageData = categoryData.packages.find((p: any) => p.title.toLowerCase() === preselectedPackageTitle.toLowerCase()) || categoryData.packages[0];

  const [hasMounted, setHasMounted] = useState(false);

  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    phone: '',
    datetime: '',
    city: '',
    location: ''
  });

  // City Dropdown States
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [filteredCities, setFilteredCities] = useState<City[]>([]);

  // Pricing Logic States
  const [isPriceChecked, setIsPriceChecked] = useState(false);
  const [isBothSide, setIsBothSide] = useState(initialBothSide);
  const [isReel, setIsReel] = useState(initialReel);
  const [surcharge, setSurcharge] = useState(0);
  const [loading, setLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [isSidebarSearching, setIsSidebarSearching] = useState(false);
  const [showMobileSummary, setShowMobileSummary] = useState(false);
  const [showWhySs, setShowWhySs] = useState(false);
  const [showTerms, setShowTerms] = useState(false);
  const [showPrivacy, setShowPrivacy] = useState(false);

  // Notification State
  const [notifications, setNotifications] = useState<{ id: number, message: string, type: 'success' | 'error' }[]>([]);

  const showNotification = (message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 4000);
  };

  useEffect(() => {
    setHasMounted(true);
    // Load Razorpay SDK
    const script = document.createElement('script');
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.async = true;
    document.body.appendChild(script);

    // Close dropdown on click outside
    const handleClickOutside = (event: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      if (document.body.contains(script)) {
        document.body.removeChild(script);
      }
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Filter cities as user types
  useEffect(() => {
    if (searchTerm === '') {
      setFilteredCities(indianCities.slice(0, 10)); // Show major ones initially
    } else {
      const filtered = indianCities.filter(c =>
        c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        c.state.toLowerCase().includes(searchTerm.toLowerCase())
      ).slice(0, 15);
      setFilteredCities(filtered);
    }
  }, [searchTerm]);

  const handleCitySelect = (city: City) => {
    setFormData({ ...formData, city: city.name });
    setSearchTerm(city.name);
    setIsOpen(false);
    setIsPriceChecked(false);
    setIsSidebarSearching(false);

    // Auto-calculate surcharge immediately (no forcing)
    if (city.state !== "Maharashtra") {
      setSurcharge(5000); // Out-of-state surcharge
    } else {
      setSurcharge(0);
    }
  };

  const handleCheckPrice = () => {
    if (!formData.city) return;
    setLoading(true);
    // Fake delay for 'premium' verification feel
    setTimeout(() => {
      setIsPriceChecked(true);
      setLoading(false);
    }, 1000);
  };

  const calculateCurrentTotal = () => {
    const base = parsePrice(packageData.discountPrice);
    const upgrade = (isBothSide && packageData.bothSidePrice) ? (parsePrice(packageData.bothSidePrice) - base) : 0;

    // Reel price is ₹1,500 as requested by the user, or as defined in packageData
    const reelPriceVal = packageData.reelPrice ? parsePrice(packageData.reelPrice) : 1500;
    const reel = isReel ? reelPriceVal : 0;

    // Explicitly add numbers to avoid string concatenation "0" bug
    return Number(base) + Number(upgrade) + Number(reel) + Number(surcharge);
  };

  const currentTotal = calculateCurrentTotal();

  const handleProceedToPay = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      showNotification("Please log in to complete your booking.", "error");
      return;
    }

    if (formData.datetime && !isValidFutureDate(formData.datetime)) {
      showNotification("Please select a future date and time for your shoot", "error");
      return;
    }

    if (!formData.city) {
      showNotification("Please select your city to continue.", "error");
      return;
    }

    if (formData.phone.length !== 10) {
      showNotification("Please enter a valid 10-digit mobile number.", "error");
      return;
    }

    setLoading(true);

    try {
      // 1. Create the pending booking entry in the database
      const newBooking: any = {
        clientName: `${formData.firstName} ${formData.lastName}`.trim(),
        email: user.email,
        phone: formData.phone,
        eventType: categoryData.label,
        eventDate: formData.datetime || "TBD",
        location: `${formData.location}, ${formData.city}`,
        hours: 4,
        status: "Pending", // Start as pending
        amount: currentTotal,
        travelCharges: surcharge,
        packageType: packageData.title,
        packageFeatures: packageData.features,
        includeBothSide: isBothSide,
        includeReel: isReel,
        message: `City: ${formData.city}${isBothSide ? ' | Both Side Included' : ''}${isReel ? ' | Reel Add-on Included' : ''}`,
        paymentMethod: "WhatsApp Enquiry"
      };

      const savedBooking = await addBooking(newBooking);

      // 2. Redirect to the new Checkout Summary page
      router.push(`/checkout/${savedBooking.id}`);

    } catch (err: any) {
      console.error("Booking creation error:", err);
      showNotification(`Error saving booking: ${err.message}`, "error");
      setLoading(false);
    }
  };

  if (!hasMounted) {
    return (
      <div className="w-full flex items-center justify-center min-h-screen bg-white font-cinzel">
        <div className="flex flex-col items-center gap-4">
          <div className="w-12 h-12 border-4 border-dark/10 border-t-gold rounded-full animate-spin" />
          <p className="text-[11px] font-black tracking-[0.3em] uppercase opacity-40">Loading Premium Experience...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full flex flex-col items-center justify-start bg-white min-h-screen pt-[104px] md:pt-[160px]">
      <div className="max-w-6xl w-full px-5 md:px-6 pb-20 md:pb-24">
        <AnimatePresence mode="wait">
          {!isSuccess ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col space-y-6 md:space-y-12"
            >
              {/* Main Booking Header (Centred & compact on mobile) */}
              <div className="text-center mb-2 md:mb-6">
                <h1 className="text-3xl sm:text-4xl md:text-7xl lg:text-8xl font-cinzel font-bold text-[#4A4D4A] tracking-wider mb-2 md:mb-5 uppercase">BOOKING</h1>
                <p className="text-[#646464] text-[10px] md:text-sm uppercase tracking-[0.2em] font-medium">
                  FILL YOUR DETAILS &amp; <span className="text-dark">SEND ENQUIRY QUICKLY</span>
                </p>
              </div>

              {/* Compact Collapsible Mobile Package Summary Pill (keeps form immediately visible above the fold!) */}
              <div className="lg:hidden w-full bg-[#F5F2ED] border border-dark/10 rounded-2xl overflow-hidden shadow-sm">
                <button
                  type="button"
                  onClick={() => setShowMobileSummary(prev => !prev)}
                  className="w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left cursor-pointer"
                >
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] font-black text-gold uppercase tracking-[0.25em]">{categoryData.label} PLAN</p>
                    <p className="text-sm font-cinzel font-bold text-dark truncate">{packageData.title}</p>
                  </div>
                  <div className="flex items-center gap-3 shrink-0">
                    <div className="text-right">
                      <p className="text-[8px] font-bold text-secondary/70 uppercase tracking-widest">Total</p>
                      <p className="text-base font-cinzel font-bold text-dark leading-none">₹{currentTotal.toLocaleString('en-IN')}</p>
                    </div>
                    <ChevronDown
                      size={18}
                      className={`text-dark/60 transition-transform duration-300 ${showMobileSummary ? 'rotate-180 text-gold' : ''}`}
                    />
                  </div>
                </button>

                <AnimatePresence>
                  {showMobileSummary && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      className="overflow-hidden border-t border-dark/10 bg-white"
                    >
                      <div className="p-4 space-y-4">
                        <ul className="space-y-2">
                          {packageData.features
                            .filter((f: string) => !f.toLowerCase().includes("both side") && !f.toLowerCase().includes("reel"))
                            .map((f: string, i: number) => (
                              <li key={i} className="flex items-start gap-2.5 text-xs text-dark/80">
                                <span className="w-1.5 h-1.5 rounded-full bg-gold mt-1.5 shrink-0" />
                                <span>{f}</span>
                              </li>
                            ))}
                        </ul>

                        {(Boolean(packageData.bothSidePrice) || Boolean(packageData.reelPrice)) && (
                          <div className="pt-3 border-t border-dark/5 space-y-2">
                            <p className="text-[9px] font-black text-secondary/60 uppercase tracking-[0.25em]">Add-ons</p>
                            {Boolean(packageData.bothSidePrice) && (
                              <div
                                onClick={() => setIsBothSide(!isBothSide)}
                                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer ${isBothSide ? 'border-gold bg-gold/10' : 'border-dark/10'}`}
                              >
                                <span className="text-xs font-bold text-dark">Both Side Coverage (+₹{formatPrice(Math.max(0, parsePrice(packageData.bothSidePrice) - parsePrice(packageData.discountPrice)))})</span>
                                <CheckCircle2 size={16} className={isBothSide ? 'text-gold' : 'text-dark/20'} />
                              </div>
                            )}
                            {Boolean(packageData.reelPrice) && (
                              <div
                                onClick={() => setIsReel(!isReel)}
                                className={`p-3 rounded-xl border flex items-center justify-between cursor-pointer ${isReel ? 'border-[#FF2D55] bg-[#FF2D55]/10' : 'border-dark/10'}`}
                              >
                                <span className="text-xs font-bold text-dark">Cinematic Reel (+₹{formatPrice(packageData.reelPrice)})</span>
                                <CheckCircle2 size={16} className={isReel ? 'text-[#FF2D55]' : 'text-dark/20'} />
                              </div>
                            )}
                          </div>
                        )}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Two Column Layout: Desktop Left Summary Card & Form */}
              <div className="flex flex-col lg:grid lg:grid-cols-[1.2fr_2fr] gap-8 lg:gap-16 items-start">

                {/* Left Card: Package Summary (Desktop only — mobile uses compact collapsible pill above) */}
                <div className="hidden lg:block w-full lg:sticky lg:top-40 space-y-6">
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="bg-white rounded-3xl shadow-[0_20px_50px_rgba(0,0,0,0.08)] border border-dark/5 p-8 md:p-12 space-y-8"
                  >
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold text-gold uppercase tracking-[0.2em]">{categoryData.label} PLAN</h3>
                      <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-dark">{packageData.title}<span className="text-gold">.</span></h2>
                    </div>

                    <div className="space-y-4">
                      <ul className="space-y-4">
                        {packageData.features
                          .filter((f: string) => !f.toLowerCase().includes("both side") && !f.toLowerCase().includes("reel"))
                          .map((f: string, i: number) => (
                            <li key={i} className="flex items-start gap-4 transition-all duration-300">
                              <div className="mt-2 shrink-0 text-gold">
                                <div className="w-1.5 h-1.5 bg-current rounded-full" />
                              </div>
                              <span className="text-sm leading-relaxed font-medium text-dark/70">
                                {f}
                              </span>
                            </li>
                          ))}
                      </ul>

                      {/* Dedicated Add-ons Section */}
                      {(Boolean(packageData.bothSidePrice) ||
                        Boolean(packageData.reelPrice) ||
                        packageData.features.some((f: string) => f.toLowerCase().includes("both side")) ||
                        packageData.features.some((f: string) => f.toLowerCase().includes("reel"))) && (
                          <div className="mt-8 pt-8 border-t border-dark/5 space-y-6">
                            <p className="text-[10px] font-black text-secondary/40 uppercase tracking-[0.3em]">Premium Add-ons</p>
                            <div className="grid grid-cols-1 gap-3">
                              {(Boolean(packageData.bothSidePrice) || packageData.features.some((f: string) => f.toLowerCase().includes("both side"))) && (
                                <div
                                  onClick={() => setIsBothSide(!isBothSide)}
                                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${isBothSide ? 'border-gold bg-gold/5' : 'border-dark/5 bg-white hover:border-gold/30'}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${isBothSide ? 'bg-gold text-white' : 'bg-[#F9F9F9] text-dark/30'}`}>
                                      <Box size={16} />
                                    </div>
                                    <div>
                                      <p className="text-[13px] font-bold text-dark">Both Side Coverage</p>
                                      <p className="text-[10px] text-secondary/60">
                                        +₹{formatPrice(packageData.bothSidePrice ? Math.max(0, parsePrice(packageData.bothSidePrice) - parsePrice(packageData.discountPrice)) : 10000)}
                                      </p>
                                    </div>
                                  </div>
                                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isBothSide ? 'bg-gold border-gold text-white' : 'border-dark/10'}`}>
                                    {isBothSide && <CheckCircle2 size={10} />}
                                  </div>
                                </div>
                              )}

                              {(Boolean(packageData.reelPrice) || packageData.features.some((f: string) => f.toLowerCase().includes("reel"))) && (
                                <div
                                  onClick={() => setIsReel(!isReel)}
                                  className={`p-4 rounded-2xl border transition-all cursor-pointer flex items-center justify-between ${isReel ? 'border-[#FF2D55] bg-[#FF2D55]/5' : 'border-dark/5 bg-white hover:border-red-500/30'}`}
                                >
                                  <div className="flex items-center gap-3">
                                    <div className={`p-2 rounded-lg ${isReel ? 'bg-[#FF2D55] text-white' : 'bg-[#F9F9F9] text-dark/30'}`}>
                                      <ShieldCheck size={16} />
                                    </div>
                                    <div>
                                      <p className="text-[13px] font-bold text-dark">Cinematic Reel</p>
                                      <p className="text-[10px] text-[#FF2D55] font-bold">
                                        +₹{formatPrice(packageData.reelPrice || 1500)}
                                      </p>
                                    </div>
                                  </div>
                                  <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center transition-all ${isReel ? 'bg-[#FF2D55] border-[#FF2D55] text-white' : 'border-dark/10'}`}>
                                    {isReel && <CheckCircle2 size={10} />}
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        )}
                    </div>

                    <div className="pt-6 border-t border-dark/5 flex items-center justify-between">
                      <div>
                        <p className="text-[10px] font-bold text-[#FF2D55] uppercase tracking-widest mb-1">Total Investment</p>
                        <span className="text-3xl font-cinzel font-bold text-dark">₹{currentTotal.toLocaleString('en-IN')}</span>
                      </div>
                    </div>
                    {/* Check Price Element (Dashed Box) - NOW SUPPORTS DIRECT SELECTION */}
                    <div className="relative mt-6">
                      {!isSidebarSearching ? (
                        <button
                          type="button"
                          onClick={() => {
                            if (!formData.city) {
                              setIsSidebarSearching(true);
                            } else {
                              handleCheckPrice();
                            }
                          }}
                          disabled={loading}
                          className={`w-full py-4 rounded-xl border-2 border-dashed transition-all flex flex-col items-center justify-center gap-1 group ${isPriceChecked ? 'border-emerald-500/30 bg-emerald-50/50' : 'border-[#4A90E2]/30 hover:border-gold hover:bg-gold/5'
                            }`}
                        >
                          {loading ? (
                            <div className="w-5 h-5 border-2 border-dark/20 border-t-dark rounded-full animate-spin" />
                          ) : isPriceChecked ? (
                            <span className="text-[10px] font-black uppercase tracking-widest text-emerald-600">Verification Complete ✓</span>
                          ) : (
                            <span className="text-[10px] font-black uppercase tracking-widest text-[#4A90E2] group-hover:text-dark transition-colors text-center px-4">
                              {formData.city ? `Check price for ${formData.city}` : "* Select your city to check price"}
                            </span>
                          )}
                        </button>
                      ) : (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.95 }}
                          animate={{ opacity: 1, scale: 1 }}
                          className="w-full space-y-2"
                        >
                          <div className="relative">
                            <input
                              autoFocus
                              type="text"
                              placeholder="Search city..."
                              value={searchTerm}
                              onChange={(e) => setSearchTerm(e.target.value)}
                              className="w-full px-4 py-3 rounded-xl border-2 border-gold/30 focus:border-gold outline-none bg-white text-dark text-xs font-bold uppercase tracking-widest"
                            />
                            <button onClick={() => setIsSidebarSearching(false)} className="absolute right-3 top-1/2 -translate-y-1/2 text-dark/30 hover:text-dark">×</button>
                          </div>

                          <div className="absolute z-50 w-full bg-white shadow-2xl border border-dark/5 mt-1 max-h-40 overflow-y-auto rounded-xl">
                            {filteredCities.map((city, i) => (
                              <button
                                key={i}
                                type="button"
                                onClick={() => handleCitySelect(city)}
                                className="w-full text-left px-4 py-3 hover:bg-gold/5 border-b border-dark/5 transition-colors flex flex-col gap-0.5"
                              >
                                <p className="text-[11px] font-cinzel font-bold text-dark">{city.name}</p>
                                <p className="text-[8px] font-black text-secondary/40 uppercase tracking-widest">{city.state}</p>
                              </button>
                            ))}
                          </div>
                        </motion.div>
                      )}
                    </div>

                    {surcharge > 0 && (
                      <p className="text-[9px] font-black text-[#FF2D55] uppercase tracking-[0.2em] text-center pt-6">Traveling Charges Included (+₹{surcharge})</p>
                    )}
                  </motion.div>
                </div>

                {/* Right Column: Detailed Form */}
                <form onSubmit={handleProceedToPay} className="w-full space-y-8 md:space-y-12">
                  <div className="space-y-2">
                    <p className="text-[10px] md:text-xs font-black uppercase tracking-widest text-gold italic">TELL US ABOUT YOU AND YOUR PLAN</p>
                    <h3 className="text-2xl sm:text-3xl md:text-4xl font-cinzel font-bold text-dark tracking-tight">Personal Information<span className="text-gold">.</span></h3>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-10">
                    {/* Name Row */}
                    <div className="md:col-span-2 space-y-3 md:space-y-4">
                      <label className="text-lg md:text-2xl font-cinzel font-bold text-dark">Name</label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
                        <div className="space-y-2">
                          <input required type="text" value={formData.firstName} onChange={(e) => setFormData({ ...formData, firstName: e.target.value })} className="w-full px-6 py-4.5 rounded-xl border border-dark/10 focus:border-dark outline-none bg-[#FAF9F6] text-dark font-medium transition-all" placeholder="First" />
                          <p className="text-[9px] font-black text-secondary/40 uppercase tracking-widest ml-1 text-left">First Name</p>
                        </div>
                        <div className="space-y-2">
                          <input required type="text" value={formData.lastName} onChange={(e) => setFormData({ ...formData, lastName: e.target.value })} className="w-full px-6 py-4.5 rounded-xl border border-dark/10 focus:border-dark outline-none bg-[#FAF9F6] text-dark font-medium transition-all" placeholder="Last" />
                          <p className="text-[9px] font-black text-secondary/40 uppercase tracking-widest ml-1 text-left">Last Name</p>
                        </div>
                      </div>
                    </div>

                    {/* Phone & Date Row */}
                    <div className="space-y-4">
                      <label className="text-2xl font-cinzel font-bold text-dark">Your Phone Number</label>
                      <input
                        required
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => {
                          const value = e.target.value.replace(/\D/g, '');
                          if (value.length <= 10) {
                            setFormData({ ...formData, phone: value });
                          }
                        }}
                        className="w-full px-6 py-4.5 rounded-xl border border-dark/10 focus:border-dark outline-none bg-[#FAF9F6] text-dark font-medium transition-all"
                        placeholder="10 Digit Mobile Number"
                      />
                      <p className="text-[9px] font-black text-secondary/40 uppercase tracking-widest ml-1">
                        {formData.phone.length === 10 ? "✓ 10 Digits Entered" : "We prefer Whatsapp !"}
                      </p>
                    </div>
                    <div className="space-y-4">
                      <label className="text-2xl font-cinzel font-bold text-dark">Time For Shoot</label>
                      <input
                        required
                        type="datetime-local"
                        min={(() => {
                          const now = new Date();
                          return `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}T00:00`;
                        })()}
                        value={formData.datetime}
                        onChange={(e) => setFormData({ ...formData, datetime: e.target.value })}
                        className="w-full px-6 py-4.5 rounded-xl border border-dark/10 focus:border-dark outline-none bg-[#FAF9F6] text-dark font-medium transition-all"
                      />
                      <p className="text-[9px] font-black text-secondary/40 uppercase tracking-widest ml-1">Pick your exact date and time</p>
                    </div>

                    {/* City & Location Row */}
                    <div className="space-y-4 relative" ref={dropdownRef}>
                      <label className="text-2xl font-cinzel font-bold text-dark">City</label>
                      <div className="relative">
                        <input
                          required
                          type="text"
                          value={searchTerm}
                          onFocus={() => setIsOpen(true)}
                          onChange={(e) => { setSearchTerm(e.target.value); setIsOpen(true); if (formData.city) { setFormData({ ...formData, city: '' }); } }}
                          className="w-full px-6 py-4.5 rounded-xl border border-dark/10 focus:border-dark outline-none bg-[#FAF9F6] text-dark font-medium transition-all pr-12"
                          placeholder="Select your city"
                        />
                        <ChevronDown className={`absolute right-4 top-1/2 -translate-y-1/2 text-dark/20 transition-transform ${isOpen ? 'rotate-180' : ''}`} size={18} />
                      </div>

                      <AnimatePresence>
                        {isOpen && (
                          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 10 }} className="absolute z-50 w-full bg-white shadow-2xl border border-dark/5 mt-2 max-h-56 overflow-y-auto rounded-xl">
                            {filteredCities.map((city, i) => (
                              <button key={i} type="button" onClick={() => handleCitySelect(city)} className="w-full text-left px-6 py-4 hover:bg-gold/5 border-b border-dark/5 transition-colors flex flex-col gap-0.5">
                                <p className="text-sm font-cinzel font-bold text-dark">{city.name}</p>
                                <p className="text-[8px] font-black text-secondary/40 uppercase tracking-widest">{city.state}</p>
                              </button>
                            ))}
                          </motion.div>
                        )}
                      </AnimatePresence>
                      <p className="text-[9px] font-black text-secondary/40 uppercase tracking-widest ml-1">Choose your city, prices may vary !</p>
                    </div>
                    <div className="space-y-4">
                      <label className="text-2xl font-cinzel font-bold text-dark">Location</label>
                      <input required type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full px-6 py-4.5 rounded-xl border border-dark/10 focus:border-dark outline-none bg-[#FAF9F6] text-dark font-medium transition-all" placeholder="Hotel/Apartment/Street" />
                      <p className="text-[9px] font-black text-secondary/40 uppercase tracking-widest ml-1">Select your meeting location</p>
                    </div>
                  </div>

                  {/* Footer Info & Button */}
                  <div className="pt-10 space-y-8 flex flex-col items-center lg:items-start text-center lg:text-left">
                    <div className="space-y-4 opacity-80 text-[9px] font-bold uppercase tracking-[0.2em] leading-relaxed max-w-sm">
                      <p>• Booking depends on availability.</p>
                      <p>
                        * By proceeding, you agree to <Link href="/terms" target="_blank" className="text-gold border-b border-gold/30 hover:border-gold transition-colors">Terms and Conditions</Link> of this booking.
                      </p>
                      <p>
                        * You also agree to SS Photo & Films <button type="button" onClick={() => setShowPrivacy(true)} className="text-gold border-b border-gold/30 hover:border-gold transition-colors">Privacy Policy</button> and provide consent to recieve Whatsapp communications.
                      </p>
                      <button
                        type="button"
                        onClick={() => setShowWhySs(true)}
                        className="flex items-center gap-1 hover:text-gold transition-all duration-300 group"
                      >
                        <span>• Why SS?</span>
                        <span className="text-gold tracking-normal lowercase ml-1 group-hover:scale-110 transition-transform">😊</span>
                      </button>
                      <p>• After sending your enquiry on WhatsApp, our team will confirm availability within 24 hrs.</p>
                      <p>• No upfront online payment is required at this step.</p>
                    </div>

                    {/* Mobile Live Total Summary right above submit */}
                    <div className="lg:hidden w-full p-4 rounded-2xl bg-[#F5F2ED] border border-dark/10 flex items-center justify-between text-left">
                      <div>
                        <p className="text-[9px] font-black text-secondary uppercase tracking-widest">{packageData.title}</p>
                        {surcharge > 0 && (
                          <p className="text-[9px] font-bold text-[#FF2D55]">Includes ₹{surcharge.toLocaleString('en-IN')} travel charges</p>
                        )}
                      </div>
                      <p className="text-xl font-cinzel font-bold text-dark">₹{currentTotal.toLocaleString('en-IN')}</p>
                    </div>

                    <button
                      type="submit"
                      disabled={loading}
                      className="w-full max-w-sm py-5 md:py-6 glass-btn-dark text-[11px] md:text-[12px] font-black tracking-[0.35em] md:tracking-[0.4em] uppercase rounded-full transition-all duration-500 relative overflow-hidden group hover:-translate-y-0.5 disabled:opacity-50 cursor-pointer"
                    >
                      <span className="relative z-10 flex items-center justify-center">{loading ? "PROCESSING..." : "CONTINUE TO ENQUIRY"}</span>
                      {/* Shimmer Effect */}
                      <div className="absolute top-0 -left-full w-full h-full bg-white/15 skew-x-[45deg] group-hover:left-[200%] transition-all duration-1000 z-0" />
                    </button>
                  </div>
                </form>
              </div>
            </motion.div>
          ) : (
            <motion.div key="success" className="text-center space-y-12 py-24 bg-[#f8f8f8] rounded-3xl border border-dark/5 p-16 shadow-2xl">
              <div className="flex justify-center">
                <div className="w-24 h-24 bg-dark text-gold rounded-full flex items-center justify-center shadow-2xl shadow-dark/20">
                  <CheckCircle2 size={56} />
                </div>
              </div>
              <h2 className="text-6xl font-cinzel font-bold text-dark uppercase tracking-tight">Booking confirmed !</h2>
              <p className="font-manrope text-[#646464] text-xs font-bold uppercase tracking-[0.3em]">We will reach out to you within 24 hours.</p>
              <div className="flex flex-col md:flex-row items-center justify-center gap-6 pt-10">
                <button onClick={() => router.push('/client')} className="w-full md:w-auto px-12 py-5 bg-dark text-white rounded-xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-gold hover:text-dark transition-all duration-500 relative overflow-hidden group shadow-xl"><span className="relative z-10">My Dashboard</span><div className="absolute top-0 -left-full w-full h-full bg-white/10 skew-x-[45deg] group-hover:left-[200%] transition-all duration-1000 z-0" /></button>
                <button onClick={() => router.push('/')} className="w-full md:w-auto px-12 py-5 border-2 border-dark text-dark rounded-xl text-[10px] font-black uppercase tracking-[0.3em] hover:bg-dark hover:text-white transition-all duration-500 relative overflow-hidden group"><span className="relative z-10">Home</span><div className="absolute top-0 -left-full w-full h-full bg-dark/5 skew-x-[45deg] group-hover:left-[200%] transition-all duration-1000 z-0" /></button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Privacy Modal */}
        <AnimatePresence>
          {showPrivacy && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowPrivacy(false)} className="absolute inset-0 bg-dark/60 backdrop-blur-sm" />
              <motion.div initial={{ opacity: 0, scale: 0.9, y: 20 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-3xl bg-white rounded-[32px] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col">
                <div className="p-8 md:p-12 overflow-y-auto">
                  <div className="flex items-center justify-between mb-8">
                    <h2 className="text-3xl font-cinzel font-bold text-dark uppercase tracking-tight">Privacy Policy</h2>
                    <button onClick={() => setShowPrivacy(false)} className="text-dark/20 hover:text-dark transition-colors text-3xl font-light">×</button>
                  </div>
                  <div className="space-y-8 text-sm text-secondary/80 leading-relaxed font-manrope">
                    <p>At SS Photo & Films, your privacy matters. This policy explains what information we collect, how we use it, and how we protect it.</p>

                    <div className="space-y-6">
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">1. Information We Collect</h4>
                        <p>Personal info (Name, Phone, Email, Location) and Project info (Event details, preferences). We also store the media content captured during shoots.</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">2. How We Use It</h4>
                        <p>To manage bookings, communicate, deliver content, and improve our services.</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">3. Communication</h4>
                        <p>We may contact you via WhatsApp, Phone, or Email regarding your project.</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">4. Media Usage</h4>
                        <p>Photos/videos may be used for portfolio/social media. If you don't want this, inform us before the shoot.</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">5. Data Protection</h4>
                        <p>We take reasonable steps to protect data, but we are not liable for external breaches beyond our control.</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">6. Sharing</h4>
                        <p>We do not sell your data. Shared only with necessary team members or delivery platforms for project completion.</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">7. Data Storage</h4>
                        <p>We store media digitally but do not guarantee permanent storage. Client must back up delivered files.</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">8. Cookies</h4>
                        <p>Basic cookies may be used for website functionality.</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">9. Your Rights</h4>
                        <p>You can request access, correction, or deletion (subject to project completion).</p>
                      </section>
                      <section>
                        <h4 className="font-bold text-dark uppercase tracking-widest text-sm mb-2">10. Updates</h4>
                        <p>We may update this policy. Continued use equals acceptance.</p>
                      </section>
                    </div>
                  </div>
                  <div className="mt-12 pt-8 border-t border-dark/5 flex justify-center">
                    <button onClick={() => setShowPrivacy(false)} className="px-10 py-4 bg-dark text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-gold hover:text-dark transition-all duration-500">I UNDERSTAND</button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Why SS Modal */}
        <AnimatePresence>
          {showWhySs && (
            <div className="fixed inset-0 z-[100] flex items-center justify-center px-6">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setShowWhySs(false)}
                className="absolute inset-0 bg-dark/60 backdrop-blur-sm"
              />
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.9, y: 20 }}
                className="relative w-full max-w-2xl bg-white rounded-[32px] shadow-2xl overflow-hidden max-h-[85vh] flex flex-col"
              >
                <div className="p-8 md:p-12 overflow-y-auto">
                  <div className="flex items-center justify-between mb-10">
                    <h2 className="text-3xl md:text-4xl font-cinzel font-bold text-dark uppercase tracking-tight">Why SS? <span className="text-gold italic">😊</span></h2>
                    <button onClick={() => setShowWhySs(false)} className="text-dark/20 hover:text-dark transition-colors text-3xl font-light">×</button>
                  </div>

                  <div className="space-y-10">
                    {[
                      {
                        title: "Candid Sanskruti Moments",
                        desc: "We also bring the spirit of Candid Sanskruti into our shoots, capturing precious, trending, and relatable moments that resonate beyond the frame."
                      },
                      {
                        title: "Signature-Style Experience",
                        desc: "A signature-style photoshoot delivering 10–15 artistically crafted images and a high-impact reel, designed for standout social media presence and captured with a refined documentary aesthetic."
                      },
                      {
                        title: "Artist-Level Creativity",
                        desc: "Each image is created with intentional composition, premium styling direction, and a focus on visual storytelling rather than basic posing."
                      },
                      {
                        title: "High-Impact Social Media Presence",
                        desc: "Your reel is crafted to instantly capture attention, boost engagement, and present your personality or brand with a cinematic feel."
                      },
                      {
                        title: "Refined Documentary Approach",
                        desc: "We focus on genuine emotions, natural interactions, and unscripted moments—resulting in visuals that feel authentic, elegant, and timeless."
                      },
                      {
                        title: "Premium Editing & Finishing",
                        desc: "Every delivered image receives high-quality artistic editing that enhances mood, colors, and details without looking artificial."
                      },
                      {
                        title: "Tailored Shooting Experience",
                        desc: "The session is customized to your style, comfort level, and the mood you want, ensuring results that feel personal and premium."
                      }
                    ].map((item, i) => (
                      <div key={i} className="group">
                        <h4 className="text-sm font-bold text-dark uppercase tracking-widest mb-3 flex items-center gap-4">
                          <span className="text-gold tracking-normal">0{i + 1}</span>
                          {item.title}
                        </h4>
                        <p className="text-sm text-secondary/70 leading-relaxed font-manrope font-medium">{item.desc}</p>
                      </div>
                    ))}
                  </div>

                  <div className="mt-12 pt-8 border-t border-dark/5 flex justify-center">
                    <button
                      onClick={() => setShowWhySs(false)}
                      className="px-10 py-4 bg-dark text-white rounded-xl text-[10px] font-black uppercase tracking-[0.2em] hover:bg-gold hover:text-dark transition-all duration-500"
                    >
                      CLOSE
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

        {/* Toast Notifications */}
        <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[200] flex flex-col space-y-3 pointer-events-none">
          <AnimatePresence>
            {notifications.map(n => (
              <motion.div key={n.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }} className={`flex items-center space-x-3 px-6 py-4 rounded-full shadow-2xl pointer-events-auto border ${n.type === 'success' ? 'bg-[#D1FAE5] text-emerald-800 border-emerald-200' : 'bg-rose-50 text-rose-800 border-rose-200'}`}>
                {n.type === 'success' ? <CheckCircle2 size={18} className="text-emerald-500" /> : <AlertCircle size={18} className="text-rose-500" />}
                <span className="text-[11px] font-black uppercase tracking-widest">{n.message}</span>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

export default function BookingPage() {
  return (
    <main className="min-h-screen bg-white font-manrope overflow-x-hidden">
      <Navbar transparentDarkText={true} />
      <Suspense fallback={<div className="min-h-screen flex items-center justify-center font-cinzel text-xl text-dark">Initialing Premium Booking Engine...</div>}>
        <BookingFormContent />
      </Suspense>
      <Footer />
    </main>
  );
}
