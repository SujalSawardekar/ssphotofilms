"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';
import { useCms } from '@/lib/CmsContext';
import EditableText from './EditableText';
import EditableImage from './EditableImage';
import Studio360Modal from './Studio360Modal';

const DEFAULT_IMAGES = [
  "/assets/hero-bg5.jpg",
  "/assets/type/01.jpg.jpeg",
  "/assets/prewedding/1ssp08645-copy.jpg",
  "/assets/type/1DSC03229 copy.jpg.jpeg",
  "/assets/type/hero-slide1.png",
];

const HeroSection = () => {
  const { contents, updateContentKey, editMode, isPreview } = useCms();
  const [currentIndex, setCurrentIndex] = useState(0);
  const [is360Open, setIs360Open] = useState(false);

  const images: string[] = contents["home.hero.images"] 
    ? JSON.parse(contents["home.hero.images"]) 
    : DEFAULT_IMAGES;

  const nextSlide = () => {
    setCurrentIndex((prev: number) => (prev + 1) % images.length);
  };

  const prevSlide = () => {
    setCurrentIndex((prev: number) => (prev - 1 + images.length) % images.length);
  };

  const handleImageChange = (newUrl: string, idx: number) => {
    const updatedImages = [...images];
    updatedImages[idx] = newUrl;
    updateContentKey("home.hero.images", JSON.stringify(updatedImages));
  };

  useEffect(() => {
    if (editMode && !isPreview) return;
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, [currentIndex, images.length, editMode, isPreview]); // Restart timer on manual click

  return (
    <section className="relative h-[100dvh] lg:h-screen w-full flex items-center justify-center overflow-hidden bg-dark">
      {/* Slideshow Background */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <EditableImage
              src={images[currentIndex]}
              onChange={(newUrl) => handleImageChange(newUrl, currentIndex)}
              alt="Hero Background"
              fill
              priority
              className={`object-cover ${images[currentIndex]?.includes('hero-bg5') ? 'object-[50%_75%]' : 'object-center'}`}
              sizes="100vw"
            />
          </motion.div>
        </AnimatePresence>
        {/* Dark Cinematic Overlay (stronger bottom scrim on mobile for crisp typography) */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/15 lg:bg-black/20 z-10" />
      </div>

      {/* Main Content Area */}
      <div className="relative z-20 w-full h-full flex flex-col justify-end lg:justify-center items-center pointer-events-none pb-24 sm:pb-28 lg:pb-0">

        <div className="w-full max-w-[1400px] px-5 md:px-12 flex flex-col lg:flex-row items-center justify-between lg:mt-auto lg:mb-32 gap-6 lg:gap-0">
          {/* Left Arrow (Desktop) */}
          <motion.button
            onClick={prevSlide}
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="hidden lg:flex items-center space-x-1 w-1/4 pointer-events-auto cursor-pointer border-none bg-transparent outline-none group"
          >
            <div className="relative flex items-center w-32">
              <div className="w-full h-[1px] bg-white group-hover:w-[120%] transition-all duration-300" />
              <div className="absolute left-0 w-2 h-2 border-l border-t border-white rotate-[-45deg] bg-transparent" />
            </div>
          </motion.button>

          {/* Editorial Title & Subtitle (Centered & cleanly anchored above bottom dock on mobile) */}
          <div className="flex flex-col items-center flex-1 px-2 md:px-4 pointer-events-auto text-center">
            <div className="lg:hidden flex items-center gap-2.5 mb-3 opacity-90">
              <span className="h-[1px] w-7 bg-gold/80" />
              <span className="font-manrope text-[9px] font-bold uppercase tracking-[0.35em] text-gold-light">
                Est. 2017
              </span>
              <span className="h-[1px] w-7 bg-gold/80" />
            </div>

            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="text-white font-cinzel text-[26px] sm:text-3xl md:text-4xl lg:text-5xl font-bold text-center leading-[1.2] tracking-[0.14em] md:tracking-[0.2em] max-w-[330px] sm:max-w-lg lg:max-w-none lg:whitespace-nowrap [text-shadow:0_2px_18px_rgba(0,0,0,0.45)]"
            >
              <EditableText cmsKey="home.hero.title" defaultVal="CAPTURING LOVE STORIES" />
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.9 }}
              className="text-white/90 font-manrope text-[10px] md:text-xs uppercase tracking-[0.28em] md:tracking-[0.5em] font-medium mt-3.5 lg:mt-6 text-center [text-shadow:0_1px_12px_rgba(0,0,0,0.5)]"
            >
              <EditableText cmsKey="home.hero.subtitle" defaultVal="UNSCRIPTED. RAW. AUTHENTIC" />
            </motion.p>
          </div>

          {/* Mobile Unified Glass Controls Dock (Slide Switcher + Studio 360° aligned neatly) */}
          <div className="flex lg:hidden items-center justify-between w-full max-w-sm gap-3 pointer-events-auto pt-2 border-t border-white/15">
            {/* Compact Glass Slide Controller */}
            <div className="inline-flex items-center gap-1 px-1.5 py-1 rounded-full bg-black/35 backdrop-blur-xl border border-white/25 shadow-[0_8px_24px_rgba(0,0,0,0.3)]">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous slide"
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/85 hover:text-gold hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronLeft size={16} />
              </button>
              <span className="px-2 text-[11px] font-manrope font-bold tracking-[0.2em] text-white">
                0{currentIndex + 1}
                <span className="text-white/40 mx-1">/</span>
                <span className="text-white/60">{String(images.length).padStart(2, '0')}</span>
              </span>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next slide"
                className="w-8 h-8 rounded-full flex items-center justify-center text-white/85 hover:text-gold hover:bg-white/10 transition-colors cursor-pointer"
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Compact Glass Studio 360° Tour Pill */}
            <button
              type="button"
              onClick={() => setIs360Open(true)}
              className="inline-flex items-center gap-2 pl-2.5 pr-4 py-2 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-xl border border-gold/50 shadow-[0_8px_24px_rgba(0,0,0,0.35),inset_0_1px_0_rgba(255,255,255,0.18)] transition-all cursor-pointer"
              title="View Studio 360° Virtual Tour"
            >
              <span className="w-6 h-6 rounded-full bg-gold/20 border border-gold/50 flex items-center justify-center text-gold">
                <Compass size={13} />
              </span>
              <span className="font-cinzel text-[10px] font-bold tracking-[0.16em] text-white uppercase whitespace-nowrap">
                360&deg; Tour
              </span>
            </button>
          </div>

          {/* Right Side Navigation elements (Desktop) */}
          <div className="hidden lg:flex flex-col items-center w-1/4 space-y-8">
            {/* Current Slide Number (Top) */}
            <span className="text-white text-sm font-bold tracking-widest leading-none">
              0{currentIndex + 1}
            </span>

            {/* Right Arrow (Middle) */}
            <motion.button
              onClick={nextSlide}
              initial={{ x: 20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="hidden lg:flex items-center justify-center w-32 pointer-events-auto cursor-pointer group border-none bg-transparent outline-none"
            >
              <div className="relative flex items-center w-full justify-center">
                <div className="w-full h-[1px] bg-white group-hover:w-[120%] transition-all duration-300" />
                <div className="absolute right-0 w-2 h-2 border-r border-b border-white rotate-[-45deg] bg-transparent" />
              </div>
            </motion.button>

            {/* Total Slide Counter (Bottom) */}
            <span className="text-white/40 text-sm font-bold tracking-widest leading-none">
              {String(images.length).padStart(2, '0')}
            </span>
          </div>
        </div>

        {/* =========================================================================
            ORIGINAL "FIND YOUR PHOTOS" CODE (Preserved for future use)
            =========================================================================
        <div className="absolute bottom-32 right-6 md:bottom-16 md:right-16 z-30 pointer-events-auto">
          <a href="/find-photos" className="block cursor-pointer">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 md:w-24 md:h-24 lg:w-32 lg:h-32 hover:scale-110 transition-transform"
            >
              <img src="/assets/icon-downloadnow.svg" alt="Badge" className="w-full h-full object-contain" />
            </motion.div>
          </a>
        </div>
        ========================================================================= */}

        {/* View Studio 360° Constant Badge (Desktop only — mobile uses unified glass dock above) */}
        <div className="hidden lg:block absolute bottom-16 right-16 z-30 pointer-events-auto">
          <button 
            onClick={() => setIs360Open(true)}
            className="group relative flex items-center justify-center cursor-pointer border-none bg-transparent outline-none focus:outline-none"
            title="View Studio 360° Virtual Tour"
          >
            {/* Subtle ambient gold aura on hover */}
            <div className="absolute inset-0 rounded-full bg-gold/10 group-hover:bg-gold/25 blur-lg transition-all duration-500 scale-110" />

            {/* Main Constant Glass Container (No rotation) */}
            <div className="w-20 h-20 md:w-28 md:h-28 lg:w-32 lg:h-32 rounded-full bg-black/45 hover:bg-black/65 backdrop-blur-xl border border-gold/40 group-hover:border-gold transition-all duration-300 shadow-[0_8px_32px_rgba(0,0,0,0.5)] group-hover:shadow-[0_0_25px_rgba(212,175,55,0.4)] flex flex-col items-center justify-center p-2 text-center relative overflow-hidden group-hover:scale-105">
              
              {/* Subtle inner delicate border */}
              <div className="absolute inset-1.5 md:inset-2 rounded-full border border-white/10 group-hover:border-gold/30 transition-colors pointer-events-none" />

              {/* Top Studio Label */}
              <span className="font-cinzel text-[7px] md:text-[9px] lg:text-[10px] font-semibold text-white/70 uppercase tracking-[0.25em] leading-tight">
                Studio
              </span>

              {/* Center 360° Highlight */}
              <div className="my-0.5 md:my-1 flex items-center justify-center">
                <span className="font-cinzel text-base md:text-2xl lg:text-3xl font-extrabold text-gold tracking-tight drop-shadow-md group-hover:scale-110 transition-transform duration-300">
                  360&deg;
                </span>
              </div>

              {/* Bottom Tour Indicator */}
              <div className="flex items-center space-x-1.5">
                <span className="w-1 md:w-1.5 h-1 md:h-1.5 rounded-full bg-gold animate-pulse" />
                <span className="font-manrope text-[6.5px] md:text-[8px] lg:text-[9px] font-bold text-white/90 uppercase tracking-[0.2em] leading-tight">
                  Tour
                </span>
              </div>

            </div>
          </button>
        </div>
      </div>

      {/* 360 Virtual Tour Interactive Modal */}
      <Studio360Modal 
        isOpen={is360Open} 
        onClose={() => setIs360Open(false)} 
        embedUrl="https://momento360.com/e/u/94ffea6f34634ad9b020700e6b3fe386?utm_campaign=embed&utm_source=other&utm_medium=embed&heading=0&pitch=0&field-of-view=75&size=medium&display-plan=true"
      />
    </section>
  );
};

export default HeroSection;
