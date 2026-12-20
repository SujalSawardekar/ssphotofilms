"use client";

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getBookingWithInstallments } from '@/lib/db';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import { CheckCircle2, ShieldCheck, ArrowRight, MessageCircle, LayoutDashboard } from 'lucide-react';
import { motion } from 'framer-motion';

const WHATSAPP_NUMBER = '917741083155'; // +91 77410 83155

export default function CheckoutPage() {
  const params = useParams();
  const router = useRouter();
  const [booking, setBooking] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [enquirySent, setEnquirySent] = useState(false);

  useEffect(() => {
    const fetchBooking = async () => {
      if (params.id) {
        try {
          const data = await getBookingWithInstallments(params.id as string);
          setBooking(data);
        } catch (err) {
          console.error("Fetch error:", err);
        } finally {
          setLoading(false);
        }
      }
    };
    fetchBooking();
  }, [params.id]);

  const formattedEventDate = booking?.eventDate && !isNaN(new Date(booking.eventDate).getTime())
    ? new Date(booking.eventDate).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
    : (booking?.eventDate || 'TBD');

  const buildWhatsAppMessage = () => {
    if (!booking) return '';

    const addOns: string[] = [];
    if (booking.includeBothSide) addOns.push('Both Side Coverage Upgrade');
    if (booking.includeReel) addOns.push('Cinematic Reel Add-on');
    if (booking.travelCharges > 0) addOns.push(`Traveling Charges (+₹${Number(booking.travelCharges).toLocaleString('en-IN')})`);

    const lines = [
      'Hello SS Photo & Films! ✨',
      'I have submitted a new booking enquiry from the website. Here are my details:',
      '',
      `📌 Ref ID: ${booking.id}`,
      `👤 Name: ${booking.clientName}`,
      `📞 Phone: ${booking.phone}`,
      `✉️ Email: ${booking.email}`,
      `🎉 Event Type: ${booking.eventType}`,
      `📦 Package: ${booking.packageType}`,
      `📅 Event Date: ${formattedEventDate}`,
      `📍 Location: ${booking.location}`,
      `➕ Add-ons: ${addOns.length > 0 ? addOns.join(', ') : 'None'}`,
      `💰 Estimated Total: ₹${Number(booking.amount).toLocaleString('en-IN')}`,
    ];

    if (booking.message) {
      lines.push(`📝 Notes: ${booking.message}`);
    }

    lines.push('', 'Please confirm availability and share the next steps. Thank you!');
    return lines.join('\n');
  };

  const handleSendWhatsApp = () => {
    if (!booking) return;
    const message = buildWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
    setEnquirySent(true);
  };

  /* Razorpay payment flow kept disabled for now — uncomment when ready to accept direct online payments.
     Previous implementation used /api/razorpay/order and /api/razorpay/verify. */

  if (loading) return (
    <div className="min-h-screen flex items-center justify-center bg-white font-cinzel">
      <div className="flex flex-col items-center space-y-4">
        <div className="w-12 h-12 border-4 border-dark/10 border-t-gold rounded-full animate-spin" />
        <p className="text-xs font-bold tracking-[0.3em] text-dark/30 uppercase">Securing Session...</p>
      </div>
    </div>
  );

  if (!booking) return (
    <div className="min-h-screen flex items-center justify-center bg-white font-cinzel">
      <div className="flex flex-col items-center space-y-4">
        <h1 className="text-3xl font-bold text-dark uppercase tracking-widest mb-2">Booking Not Found</h1>
        <p className="text-xs font-bold tracking-[0.2em] text-dark/50 uppercase">The requested booking could not be found or the link is invalid.</p>
        <button 
          onClick={() => router.push('/')}
          className="mt-6 px-8 py-3 bg-dark text-white text-xs font-bold tracking-[0.2em] uppercase rounded-full hover:bg-[#FF2D55] transition-colors"
        >
          Return Home
        </button>
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-white font-manrope pt-[180px] pb-32 flex flex-col">
      <Navbar transparentDarkText={true} />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex-1 flex flex-col items-center justify-center mb-20">
        
        {/* Title Section */}
        <div className="text-center mb-10">
          <h1 className="text-4xl md:text-5xl font-cinzel font-bold text-[#4A4D4A] tracking-wider mb-2 uppercase text-center">
            Enquiry Summary<span className="text-gold">.</span>
          </h1>
          <p className="text-[#646464] text-[10px] md:text-xs font-black uppercase tracking-[0.4em] opacity-80">
            Confirm your details and <span className="text-dark">SEND YOUR ENQUIRY ON WHATSAPP</span>
          </p>
        </div>

        {/* Improved Summary Card (Wider & One-Page Focused) */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-5xl bg-white rounded-[40px] shadow-[0_48px_96px_-12px_rgba(0,0,0,0.08)] border border-dark/5 p-8 md:p-14 relative overflow-hidden"
        >
          <div className="flex flex-col lg:flex-row gap-12 lg:gap-20">
            {/* Left Column: Shoot Details */}
            <div className="flex-1 space-y-8">
               <div className="space-y-2">
                  <h2 className="text-xs font-black text-[#646464] uppercase tracking-widest leading-relaxed">
                    {booking.eventType} SHOOT AT {booking.location.split(',').pop()?.trim().toUpperCase()}, PLAN:
                  </h2>
                  <h3 className="text-5xl md:text-6xl font-cinzel font-bold text-dark leading-tight tracking-tight">
                    {booking.packageType}<span className="text-[#FF2D55]">.</span>
                  </h3>
               </div>

               <div className="space-y-6">
                  <p className="text-xs font-bold text-secondary uppercase tracking-widest italic decoration-gold underline-offset-8 underline">
                    {booking.includeBothSide ? "Full Both Side Coverage" : "Photography Only"}
                  </p>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-3">
                    {booking.packageFeatures
                      .filter((f: string) => {
                        const isBothSide = f.toLowerCase().includes("both side");
                        const isReel = f.toLowerCase().includes("reel");
                        // Only show if it matches the boolean flag or if it's NOT an addon string
                        if (isBothSide) return booking.includeBothSide;
                        if (isReel) return booking.includeReel;
                        return true;
                      })
                      .map((f: string, i: number) => (
                        <li key={i} className="flex items-start gap-4">
                          <div className="w-1 h-1 bg-gold mt-2 rounded-full shrink-0" />
                          <span className="text-[11px] font-medium text-dark/70 leading-relaxed uppercase tracking-tight">{f}</span>
                        </li>
                      ))}
                  </ul>
                  <div className="pt-6 border-t border-dark/5">
                    <p className="text-[9px] font-black text-dark/30 uppercase tracking-[0.2em] leading-relaxed">1 Photographer with Prime lens and technical lighting Setup.</p>
                  </div>
               </div>
            </div>

            {/* Right Column: Pricing & Payment */}
            <div className="w-full lg:w-[350px] flex flex-col justify-between">
               <div className="space-y-8">
                  {/* Amount Section with Breakdown */}
                  <div className="space-y-4">
                    <div className="space-y-1">
                      <p className="text-[10px] font-black text-dark/40 uppercase tracking-widest">Pricing Breakdown:</p>
                      <div className="flex justify-between items-center text-[11px] font-bold text-dark/60">
                        <span>Base Package</span>
                        <span>₹{(booking.amount - (booking.travelCharges || 0)).toLocaleString('en-IN')}</span>
                      </div>
                      {booking.travelCharges > 0 && (
                        <div className="flex justify-between items-center text-[11px] font-bold text-[#FF2D55]">
                          <span>Traveling Charges</span>
                          <span>+ ₹{booking.travelCharges.toLocaleString('en-IN')}</span>
                        </div>
                      )}
                      
                      {booking.includeReel && (
                        <div className="flex justify-between items-center text-[11px] font-bold text-[#FF2D55]">
                          <span>Cinematic Reel Add-on</span>
                          <span>+ Included</span>
                        </div>
                      )}

                      {booking.includeBothSide && (
                        <div className="flex justify-between items-center text-[11px] font-bold text-gold">
                          <span>Both Side Coverage Upgrade</span>
                          <span>+ Included</span>
                        </div>
                      )}
                    </div>
                    
                    <div className="pt-4 border-t border-dark/10 space-y-1">
                      <p className="text-[10px] font-black text-[#FF2D55] uppercase tracking-widest">Total Investment:</p>
                      <p className="text-5xl font-cinzel font-bold text-dark tracking-tighter">₹{booking.amount.toLocaleString('en-IN')}</p>
                    </div>
                  </div>

                  {/* Shoot Info Summary */}
                  <div className="space-y-4 pt-6 border-t border-dark/5">
                    <p className="text-[10px] font-black text-[#646464] uppercase tracking-widest">Booking Info:</p>
                    <div className="space-y-1">
                      <p className="text-xs font-bold text-dark uppercase tracking-tight">{booking.clientName}</p>
                      <div className="flex flex-col space-y-1 pt-2">
                        <div className="flex items-center text-[10px] font-black text-dark uppercase tracking-widest">
                          <CheckCircle2 size={12} className="mr-2 text-emerald-500" />
                          {formattedEventDate}
                        </div>
                        <p className="text-[9px] font-medium text-secondary/60 leading-relaxed uppercase tracking-wide truncate">{booking.location}</p>
                      </div>
                    </div>
                  </div>
               </div>

                {/* Send Enquiry on WhatsApp Button */}
                <div className="mt-8 space-y-3">
                  <button
                    onClick={handleSendWhatsApp}
                    className="w-full bg-[#25D366] hover:bg-[#1EB958] text-white py-5 px-4 rounded-full text-[11px] font-black tracking-[0.22em] uppercase transition-all duration-500 relative overflow-hidden group shadow-[0_12px_30px_rgba(37,211,102,0.28)] cursor-pointer border border-white/30 backdrop-blur-md"
                  >
                    <span className="relative z-10 flex items-center justify-center gap-2.5">
                      <MessageCircle size={17} />
                      <span>Send Enquiry on WhatsApp</span>
                      <ArrowRight size={14} className="group-hover:translate-x-1.5 transition-transform" />
                    </span>
                    {/* Shimmer Effect */}
                    <div className="absolute top-0 -left-full w-full h-full bg-white/15 skew-x-[45deg] group-hover:left-[200%] transition-all duration-1000 z-0" />
                  </button>

                  {enquirySent && (
                    <div className="p-3.5 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-2">
                      <p className="text-[11px] font-bold text-emerald-800">
                        WhatsApp chat opened! Please tap Send to share your details with our team.
                      </p>
                      <button
                        onClick={() => router.push('/client')}
                        className="inline-flex items-center gap-1.5 text-[10px] font-black uppercase tracking-widest text-emerald-700 hover:text-dark transition-colors cursor-pointer"
                      >
                        <LayoutDashboard size={12} />
                        <span>View My Dashboard</span>
                      </button>
                    </div>
                  )}

                  <div className="mt-2 flex flex-col items-center gap-1.5">
                    <div className="flex items-center justify-center gap-2">
                      <ShieldCheck size={12} className="text-emerald-500" />
                      <span className="text-[8px] font-black text-secondary/60 uppercase tracking-widest">
                        No Payment Required Now &bull; Direct Enquiry to +91 77410 83155
                      </span>
                    </div>
                  </div>
                </div>
            </div>
          </div>
        </motion.div>
      </div>

      <Footer />
    </main>
  );
}
