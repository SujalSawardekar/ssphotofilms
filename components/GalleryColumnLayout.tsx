"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { useSearchParams } from 'next/navigation';
import { galleryCategories as DEFAULT_CATEGORIES, galleryStories as DEFAULT_STORIES } from '@/lib/galleryData';
import { useCms } from '@/lib/CmsContext';
import { cn } from '@/lib/utils';

// Custom Arrow Icon matched to the gallery design
const GalleryArrow = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    stroke="currentColor"
    strokeWidth="2.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <line x1="5" y1="12" x2="19" y2="12"></line>
    <polyline points="12 5 19 12 12 19"></polyline>
  </svg>
);

const GalleryColumnLayout = () => {
  const { gallery } = useCms();
  const galleryStories = gallery.length > 0 ? gallery : DEFAULT_STORIES;
  const galleryCategories = DEFAULT_CATEGORIES;

  const searchParams = useSearchParams();
  const [categoryIndex, setCategoryIndex] = useState(0);
  const [storyIndex, setStoryIndex] = useState(0);

  // Sync category index from URL search params
  useEffect(() => {
    const categoryQuery = searchParams.get('category');
    if (categoryQuery) {
      const queryMap: Record<string, string> = {
        'wedding': 'WEDDINGS',
        'haldi': 'HALDI',
        'pre-wedding': 'PRE-WEDDING',
        'maternity': 'MATERNITY',
        'kids': 'BABY & KIDS',
        'engagement': 'ENGAGEMENT',
        'portrait': 'PORTRAIT'
      };

      const normalizedCategory = queryMap[categoryQuery.toLowerCase()];
      const targetIndex = galleryCategories.findIndex(c => c === normalizedCategory);

      if (targetIndex !== -1) {
        setCategoryIndex(targetIndex);
        setStoryIndex(0);
      }
    }
  }, [searchParams, galleryCategories]);

  const activeCategory = galleryCategories[categoryIndex];
  const filteredStories = galleryStories.filter(s => s.category === activeCategory);

  // Auto-slideshow for the left featured section
  useEffect(() => {
    if (filteredStories.length <= 1) return;
    const timer = setInterval(() => {
      setStoryIndex((prev) => (prev + 1) % filteredStories.length);
    }, 6000);
    return () => clearInterval(timer);
  }, [filteredStories.length, storyIndex, categoryIndex]);

  const nextCategory = () => {
    setCategoryIndex((prev) => (prev + 1) % galleryCategories.length);
    setStoryIndex(0);
  };

  const prevCategory = () => {
    setCategoryIndex((prev) => (prev - 1 + galleryCategories.length) % galleryCategories.length);
    setStoryIndex(0);
  };

  const nextStory = () => {
    if (filteredStories.length === 0) return;
    setStoryIndex((prev) => (prev + 1) % filteredStories.length);
  };

  const prevStory = () => {
    if (filteredStories.length === 0) return;
    setStoryIndex((prev) => (prev - 1 + filteredStories.length) % filteredStories.length);
  };

  const currentStory = filteredStories[storyIndex] || filteredStories[0] || galleryStories[0];

  return (
    <div className="max-w-[1440px] mx-auto px-4 sm:px-6 md:px-10 pb-16 md:pb-24 bg-background text-dark relative">

      {/* Compact Horizontal Category Strip */}
      <div className="flex items-center gap-2 overflow-x-auto scrollbar-hide pb-4 mb-6 md:mb-8 border-b border-dark/10">
        {galleryCategories.map((cat, idx) => {
          const isActive = idx === categoryIndex;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => {
                setCategoryIndex(idx);
                setStoryIndex(0);
              }}
              className={cn(
                "px-4 py-2 rounded-lg text-[10px] md:text-xs font-bold uppercase tracking-[0.2em] whitespace-nowrap shrink-0 transition-all duration-300 cursor-pointer",
                isActive
                  ? "bg-dark text-white shadow-sm"
                  : "bg-white/60 text-dark/60 hover:text-dark hover:bg-white border border-dark/5"
              )}
            >
              {cat}
            </button>
          );
        })}
      </div>

      {/* Main Split Editorial Layout */}
      <div className="flex flex-col lg:flex-row gap-8 lg:gap-10 items-start">

        {/* LEFT COLUMN: Sticky Featured Story */}
        <div className="w-full lg:w-[48%] lg:sticky lg:top-[104px] aspect-[4/5] sm:aspect-[16/11] lg:aspect-auto lg:h-[calc(100vh-140px)] flex flex-col justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStory.id}
              initial={{ opacity: 0, scale: 0.985 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.015 }}
              transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
              className="relative group cursor-pointer overflow-hidden w-full h-full rounded-2xl shadow-2xl border border-dark/5 bg-dark"
            >
              <Link href={`/gallery/${currentStory.slug}`} className="block w-full h-full relative">
                <Image
                  src={currentStory.mainImage}
                  alt={currentStory.title}
                  fill
                  priority
                  quality={80}
                  className="w-full h-full object-cover grayscale-[25%] brightness-95 group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700"
                  sizes="(max-width: 1024px) 100vw, 48vw"
                />

                {/* Top Numeric Counter */}
                {filteredStories.length > 0 && (
                  <div className="absolute top-5 right-5 z-20 px-3 py-1.5 rounded-lg bg-black/35 backdrop-blur-xl border border-white/20 text-white text-[10px] font-bold tracking-[0.2em]">
                    {String(storyIndex + 1).padStart(2, '0')} / {String(filteredStories.length).padStart(2, '0')}
                  </div>
                )}

                {/* Bottom Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 md:bottom-9 md:left-9 z-10 text-white pointer-events-none">
                  <p className="text-[9px] md:text-[10px] font-manrope font-bold uppercase tracking-[0.4em] mb-2 text-gold-light">
                    {currentStory.date}
                  </p>
                  <h3 className="text-xl md:text-2xl lg:text-3xl font-cinzel font-bold leading-tight tracking-wide mb-1 uppercase truncate">
                    {currentStory.title}
                  </h3>
                  <p className="text-sm md:text-base font-cinzel italic opacity-90 truncate">
                    - {currentStory.names}
                  </p>
                </div>
              </Link>

              {/* Frosted Glass Arrows */}
              {filteredStories.length > 1 && (
                <div className="absolute inset-0 flex items-center justify-between px-4 md:px-6 z-20 pointer-events-none opacity-80 lg:opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); prevStory(); }}
                    aria-label="Previous story"
                    className="pointer-events-auto p-3 bg-white/15 backdrop-blur-xl border border-white/30 hover:bg-white text-white hover:text-dark rounded-full transition-all duration-300 cursor-pointer shadow-lg"
                  >
                    <GalleryArrow className="w-4 h-4 md:w-5 md:h-5 rotate-180" />
                  </button>
                  <button
                    type="button"
                    onClick={(e) => { e.preventDefault(); nextStory(); }}
                    aria-label="Next story"
                    className="pointer-events-auto p-3 bg-white/15 backdrop-blur-xl border border-white/30 hover:bg-white text-white hover:text-dark rounded-full transition-all duration-300 cursor-pointer shadow-lg"
                  >
                    <GalleryArrow className="w-4 h-4 md:w-5 md:h-5" />
                  </button>
                </div>
              )}
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT COLUMN: Category Heading & Compact Staggered Grid */}
        <div className="w-full lg:w-[52%] flex flex-col">

          {/* Category Title Row with Glass Arrows */}
          <div className="flex items-center justify-between gap-4 mb-6 md:mb-8">
            <AnimatePresence mode="wait">
              <motion.h2
                key={activeCategory}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.3 }}
                className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-cinzel font-bold text-dark tracking-[0.12em] uppercase"
              >
                {activeCategory}
              </motion.h2>
            </AnimatePresence>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={prevCategory}
                aria-label="Previous category"
                className="p-2.5 md:p-3 glass-btn-light text-dark rounded-lg transition-all duration-300 cursor-pointer"
              >
                <GalleryArrow className="w-4 h-4 rotate-180" />
              </button>
              <button
                type="button"
                onClick={nextCategory}
                aria-label="Next category"
                className="p-2.5 md:p-3 glass-btn-light text-dark rounded-lg transition-all duration-300 cursor-pointer"
              >
                <GalleryArrow className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Tighter Staggered 4:5 Story Grid */}
          <div className="grid grid-cols-2 gap-x-4 sm:gap-x-6 gap-y-6 sm:gap-y-8 items-start content-start">
            {filteredStories.map((story, idx) => (
              <motion.div
                key={story.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: (idx % 2) * 0.1 }}
                viewport={{ once: true }}
                className={cn(
                  "group flex flex-col space-y-2.5",
                  idx % 2 !== 0 && "sm:mt-8"
                )}
              >
                <Link href={`/gallery/${story.slug}`} className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-md bg-dark/5 block">
                  <Image
                    src={story.mainImage}
                    alt={story.title}
                    fill
                    quality={75}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    sizes="(max-width: 768px) 46vw, 24vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <span className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/65 backdrop-blur-md border border-white/70 flex items-center justify-center text-dark opacity-0 group-hover:opacity-100 translate-y-1 group-hover:translate-y-0 transition-all duration-300">
                    <GalleryArrow className="w-3.5 h-3.5 -rotate-45" />
                  </span>
                </Link>

                <div className="space-y-0.5 overflow-hidden px-0.5">
                  <p className="text-[9px] md:text-[10px] font-manrope font-bold text-dark/45 uppercase tracking-[0.25em] truncate">
                    {story.date} / {story.category}
                  </p>
                  <h4 className="text-xs sm:text-sm md:text-base font-cinzel font-bold text-dark/85 group-hover:text-gold transition-colors duration-300 truncate uppercase">
                    {story.title}
                  </h4>
                  <p className="text-dark/55 font-cinzel italic text-[11px] sm:text-xs truncate">
                    - {story.names}
                  </p>
                </div>
              </motion.div>
            ))}

            {filteredStories.length === 0 && (
              <div className="col-span-full py-16 text-center border border-dashed border-dark/15 rounded-2xl">
                <p className="text-dark/30 font-cinzel italic text-xl uppercase tracking-widest">
                  More stories coming soon
                </p>
              </div>
            )}
          </div>
        </div>

      </div>
    </div>
  );
};

export default GalleryColumnLayout;
