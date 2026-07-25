'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Sparkles } from 'lucide-react';
import { GithubIcon, TelegramIcon, InstagramIcon } from '../ui/Icons';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import { useLanguage } from '@/context/LanguageContext';

interface FooterProps {
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function Footer({ onPlayHover, onPlayClick }: FooterProps) {
  const [time, setTime] = useState('');
  const { lang } = useLanguage();

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          timeZone: 'Asia/Tashkent',
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        })
      );
    };

    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-[#030612] text-slate-400 py-16 border-t border-white/10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Footer Row */}
        <div className="flex flex-col md:flex-row items-center justify-between gap-8 pb-12 border-b border-white/5">
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px]">
              <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-cyan-400" />
              </div>
            </div>
            <div>
              <div className="font-space text-lg font-bold text-white tracking-tight uppercase">
                {PORTFOLIO_DATA.developer.name}
              </div>
              <div className="text-xs text-cyan-400 font-mono-code">
                {PORTFOLIO_DATA.developer.title[lang]}
              </div>
            </div>
          </div>

          {/* Live Tashkent Clock */}
          <div className="flex items-center gap-3 px-4 py-2 rounded-2xl bg-slate-900/80 border border-white/5 font-mono-code text-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-slate-400">TASHKENT (UZT):</span>
            <span className="text-white font-bold">{time || '12:00:00 PM'}</span>
          </div>

          {/* Back to Top */}
          <MagneticButton onMouseEnter={onPlayHover} onClick={() => { onPlayClick(); scrollToTop(); }}>
            <button className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-slate-900 hover:bg-slate-800 border border-white/10 text-xs font-space font-bold text-white transition-all">
              <span>{lang === 'uz' ? 'Yuqoriga Qaytish' : 'Back to Top'}</span>
              <ArrowUp className="w-4 h-4 text-cyan-400" />
            </button>
          </MagneticButton>
        </div>

        {/* Bottom Copyright & Links */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-8 text-xs font-mono-code">
          <div>
            © {new Date().getFullYear()} {PORTFOLIO_DATA.developer.name}. {lang === 'uz' ? 'Barcha huquqlar himoyalangan.' : 'All rights reserved.'}
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-4">
            <a
              href={PORTFOLIO_DATA.developer.socials.telegram}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={onPlayHover}
              className="text-slate-400 hover:text-cyan-400 transition-colors"
            >
              <TelegramIcon className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.developer.socials.instagram}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={onPlayHover}
              className="text-slate-400 hover:text-rose-400 transition-colors"
            >
              <InstagramIcon className="w-4 h-4" />
            </a>
            <a
              href={PORTFOLIO_DATA.developer.socials.github}
              target="_blank"
              rel="noreferrer"
              onMouseEnter={onPlayHover}
              className="text-slate-400 hover:text-purple-400 transition-colors"
            >
              <GithubIcon className="w-4 h-4" />
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
