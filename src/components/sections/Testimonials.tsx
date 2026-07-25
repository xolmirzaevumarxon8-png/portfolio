'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface TestimonialsProps {
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function Testimonials({ onPlayHover, onPlayClick }: TestimonialsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const { lang } = useLanguage();

  const testimonials = PORTFOLIO_DATA.testimonials;
  const current = testimonials[currentIndex];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % testimonials.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [testimonials.length]);

  const handleNext = () => {
    onPlayClick();
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    onPlayClick();
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section id="testimonials" className="relative py-28 bg-[#0B0F17] overflow-hidden border-t border-white/5">
      {/* Background Accent Lines */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono-code mb-4">
            <Quote className="w-3.5 h-3.5 text-purple-400" /> {lang === 'uz' ? 'USTOZLAR VA MIJOZLAR FIKRI' : 'ENDORSEMENTS'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            {lang === 'uz' ? 'Kasbiy Mahorat va Ishonch' : 'What People Say'} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400">
              {lang === 'uz' ? 'Haqida Mulohazalar' : 'About My Craft'}
            </span>
          </h2>
        </div>

        {/* Carousel Container */}
        <div className="glass-card rounded-3xl p-8 sm:p-12 border border-white/10 relative shadow-2xl">
          <Quote className="absolute top-8 right-8 w-20 h-20 text-purple-500/10 pointer-events-none" />

          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="flex flex-col md:flex-row items-center gap-8"
            >
              {/* Avatar Image */}
              <div className="relative w-24 h-24 sm:w-32 sm:h-32 rounded-full overflow-hidden border-2 border-purple-500/40 p-1 shrink-0">
                <div className="relative w-full h-full rounded-full overflow-hidden">
                  <Image
                    src={current.avatar}
                    alt={current.name}
                    fill
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Text Block */}
              <div className="flex-1 space-y-4 text-center md:text-left">
                {/* Rating Stars */}
                <div className="flex items-center justify-center md:justify-start gap-1">
                  {[...Array(current.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                <blockquote className="text-slate-200 text-base sm:text-lg italic leading-relaxed font-inter">
                  &ldquo;{current.quote[lang]}&rdquo;
                </blockquote>

                <div>
                  <h3 className="text-lg font-bold font-space text-white">{current.name}</h3>
                  <p className="text-xs font-mono-code text-cyan-400">
                    {current.role[lang]} • <span className="text-slate-400">{current.company}</span>
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-8 pt-6 border-t border-white/5">
            {/* Slide Indicator Dots */}
            <div className="flex items-center gap-2">
              {testimonials.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => {
                    onPlayClick();
                    setCurrentIndex(idx);
                  }}
                  className={`h-2 rounded-full transition-all duration-300 ${
                    idx === currentIndex ? 'w-8 bg-purple-500' : 'w-2 bg-slate-700 hover:bg-slate-500'
                  }`}
                />
              ))}
            </div>

            {/* Prev / Next Buttons */}
            <div className="flex items-center gap-3">
              <button
                onClick={handlePrev}
                onMouseEnter={onPlayHover}
                className="p-3 rounded-full bg-slate-800/80 hover:bg-purple-600 text-white border border-white/10 transition-colors"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={handleNext}
                onMouseEnter={onPlayHover}
                className="p-3 rounded-full bg-slate-800/80 hover:bg-purple-600 text-white border border-white/10 transition-colors"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
