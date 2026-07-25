'use client';

import dynamic from 'next/dynamic';
import { motion } from 'framer-motion';
import { ArrowDown, Download, Mail, Rocket } from 'lucide-react';
import MagneticButton from '../ui/MagneticButton';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

const HeroCanvas = dynamic(() => import('../3d/HeroCanvas'), { ssr: false });

interface HeroProps {
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function Hero({ onPlayHover, onPlayClick }: HeroProps) {
  const { lang } = useLanguage();

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden bg-[#050816] pt-20">
      {/* 3D Interactive Background Canvas */}
      <HeroCanvas />

      {/* Moving Ambient Mesh Glow Gradients */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-purple-600/20 rounded-full blur-[150px] animate-pulse-glow pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-cyan-500/15 rounded-full blur-[150px] animate-pulse-glow pointer-events-none" style={{ animationDelay: '2s' }} />

      {/* Foreground Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        
        {/* Status Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-panel border border-purple-500/30 mb-8"
        >
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500" />
          </span>
          <span className="text-xs font-mono-code text-slate-300">
            {PORTFOLIO_DATA.developer.status[lang]}
          </span>
        </motion.div>

        {/* Large Headline */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-5xl sm:text-7xl lg:text-8xl font-black font-space tracking-tight text-white mb-6 leading-none"
        >
          {lang === 'uz' ? 'Salom, Men ' : "Hi, I'm "}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300 drop-shadow-[0_0_35px_rgba(124,58,237,0.5)]">
            {PORTFOLIO_DATA.developer.name}
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg sm:text-2xl font-light text-slate-300 max-w-3xl mb-12 leading-relaxed"
        >
          <span className="font-semibold text-cyan-400">Full Stack Developer</span> {PORTFOLIO_DATA.developer.subheadline[lang]}
        </motion.p>

        {/* Action Call-to-Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-wrap items-center justify-center gap-4 sm:gap-6"
        >
          <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
            <a
              href="#projects"
              className="px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-space font-bold text-sm flex items-center gap-2.5 shadow-xl shadow-purple-600/30 hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              <Rocket className="w-4 h-4" /> {lang === 'uz' ? 'Loyihalarni Ko’rish' : 'View Projects'}
            </a>
          </MagneticButton>

          <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
            <a
              href="#contact"
              className="px-8 py-4 rounded-2xl glass-panel border border-white/15 text-white font-space font-bold text-sm flex items-center gap-2.5 hover:bg-white/10 transition-all duration-300"
            >
              <Mail className="w-4 h-4 text-cyan-400" /> {lang === 'uz' ? 'Bog’lanish' : 'Contact Me'}
            </a>
          </MagneticButton>

          <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
            <a
              href={PORTFOLIO_DATA.developer.socials.resume}
              target="_blank"
              rel="noreferrer"
              className="px-8 py-4 rounded-2xl bg-slate-900/80 border border-purple-500/40 text-purple-300 hover:text-white font-space font-bold text-sm flex items-center gap-2.5 hover:bg-purple-950/40 transition-all duration-300"
            >
              <Download className="w-4 h-4 text-purple-400" /> {lang === 'uz' ? 'Rezyumeni Yuklash' : 'Download Resume'}
            </a>
          </MagneticButton>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-slate-500 hover:text-cyan-400 cursor-pointer transition-colors"
          onClick={() => {
            onPlayClick();
            document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
          }}
        >
          <span className="text-[10px] uppercase font-mono-code tracking-widest">{lang === 'uz' ? 'Pastga Pastlang' : 'Scroll Down'}</span>
          <ArrowDown className="w-4 h-4 animate-bounce" />
        </motion.div>

      </div>
    </section>
  );
}
