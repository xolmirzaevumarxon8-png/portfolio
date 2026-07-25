'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Terminal, Search, Menu, X, Sparkles, Globe, Palette, Gamepad2 } from 'lucide-react';
import MagneticButton from './MagneticButton';
import { useLanguage } from '@/context/LanguageContext';
import { useTheme, ThemePreset } from '@/context/ThemeContext';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface NavbarProps {
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenTerminal: () => void;
  onOpenCommandPalette: () => void;
  onOpenGame: () => void;
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function Navbar({
  soundEnabled,
  onToggleSound,
  onOpenTerminal,
  onOpenCommandPalette,
  onOpenGame,
  onPlayHover,
  onPlayClick,
}: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themePickerOpen, setThemePickerOpen] = useState(false);

  const { lang, toggleLang } = useLanguage();
  const { theme, setTheme } = useTheme();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const themes: { id: ThemePreset; name: string; color: string }[] = [
    { id: 'purple-cyan', name: 'Neon Violet', color: '#7C3AED' },
    { id: 'matrix-green', name: 'Cyber Matrix', color: '#10B981' },
    { id: 'sunset-amber', name: 'Sunset Amber', color: '#F43F5E' },
    { id: 'royal-blue', name: 'Royal Blue', color: '#2563EB' },
  ];

  const navLinks = [
    { name: lang === 'uz' ? 'Haqimda' : 'About', href: '#about' },
    { name: lang === 'uz' ? 'Ko’nikmalar' : 'Skills', href: '#skills' },
    { name: lang === 'uz' ? 'Tajriba' : 'Experience', href: '#experience' },
    { name: lang === 'uz' ? 'Loyihalar' : 'Projects', href: '#projects' },
    { name: lang === 'uz' ? 'Kod' : 'Code', href: '#code' },
    { name: lang === 'uz' ? 'Xizmatlar' : 'Services', href: '#services' },
    { name: lang === 'uz' ? 'Aloqa' : 'Contact', href: '#contact' },
  ];

  return (
    <motion.header
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'py-3 bg-[#050816]/80 backdrop-blur-xl border-b border-white/10 shadow-2xl' : 'py-5 bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
          <a href="#" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-purple-600 via-blue-600 to-cyan-400 p-[1px] shadow-lg shadow-purple-500/20">
              <div className="w-full h-full bg-[#050816] rounded-[11px] flex items-center justify-center group-hover:bg-transparent transition-colors duration-300">
                <Sparkles className="w-5 h-5 text-cyan-400 group-hover:text-white transition-colors" />
              </div>
            </div>
            <div className="flex flex-col">
              <span className="font-space text-base font-bold text-white tracking-tight flex items-center gap-1.5 uppercase">
                {PORTFOLIO_DATA.developer.name}
                <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </span>
              <span className="text-[10px] uppercase tracking-widest text-cyan-400 font-mono-code">
                {PORTFOLIO_DATA.developer.title[lang]}
              </span>
            </div>
          </a>
        </MagneticButton>

        {/* Desktop Nav Links */}
        <nav className="hidden lg:flex items-center gap-1 bg-slate-900/60 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 shadow-inner">
          {navLinks.map((link) => (
            <MagneticButton key={link.name} onMouseEnter={onPlayHover} onClick={onPlayClick}>
              <a
                href={link.href}
                className="px-3.5 py-1.5 text-xs font-medium text-slate-300 hover:text-white hover:bg-white/10 rounded-full transition-all duration-200"
              >
                {link.name}
              </a>
            </MagneticButton>
          ))}
        </nav>

        {/* Controls: Theme Switcher, Mini-Game, Language Switcher, Command Palette, Terminal, Sound */}
        <div className="hidden sm:flex items-center gap-2">
          {/* Live Theme Palette Picker */}
          <div className="relative">
            <MagneticButton onMouseEnter={onPlayHover} onClick={() => { onPlayClick(); setThemePickerOpen(!themePickerOpen); }}>
              <button
                className="p-2 rounded-full bg-slate-900 border border-purple-500/40 text-purple-400 hover:text-white transition-all"
                title="Change Color Theme Palette"
              >
                <Palette className="w-4 h-4" />
              </button>
            </MagneticButton>

            <AnimatePresence>
              {themePickerOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: 10, scale: 0.95 }}
                  className="absolute top-12 right-0 bg-[#0F172A] border border-purple-500/30 p-2 rounded-2xl shadow-2xl flex flex-col gap-1.5 min-w-[140px] z-50 font-mono-code text-xs"
                >
                  {themes.map((t) => (
                    <button
                      key={t.id}
                      onClick={() => {
                        onPlayClick();
                        setTheme(t.id);
                        setThemePickerOpen(false);
                      }}
                      className={`flex items-center gap-2 px-3 py-1.5 rounded-xl hover:bg-slate-800 transition-colors text-left ${
                        theme === t.id ? 'bg-purple-950 text-white font-bold' : 'text-slate-300'
                      }`}
                    >
                      <span className="w-3 h-3 rounded-full" style={{ backgroundColor: t.color }} />
                      <span>{t.name}</span>
                    </button>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Arcade Mini-Game Launcher */}
          <MagneticButton onMouseEnter={onPlayHover} onClick={() => { onPlayClick(); onOpenGame(); }}>
            <button
              className="p-2 rounded-full bg-slate-900 border border-emerald-500/40 text-emerald-400 hover:text-white transition-all shadow-md shadow-emerald-500/10"
              title="Play Code Defender Mini-Game"
            >
              <Gamepad2 className="w-4 h-4" />
            </button>
          </MagneticButton>

          {/* Language Switcher */}
          <MagneticButton onMouseEnter={onPlayHover} onClick={() => { onPlayClick(); toggleLang(); }}>
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-slate-900 border border-cyan-500/40 text-cyan-300 hover:text-white text-xs font-mono-code font-bold transition-all shadow-md shadow-cyan-500/10"
              title="Switch Language (EN / UZ)"
            >
              <Globe className="w-3.5 h-3.5 text-cyan-400" />
              <span>{lang.toUpperCase()}</span>
            </button>
          </MagneticButton>

          {/* Command Palette Trigger */}
          <MagneticButton onMouseEnter={onPlayHover} onClick={() => { onPlayClick(); onOpenCommandPalette(); }}>
            <button
              className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/80 hover:bg-slate-800 border border-white/10 text-slate-300 hover:text-white text-xs transition-all"
              title="Command Palette (Ctrl+K)"
            >
              <Search className="w-3.5 h-3.5 text-cyan-400" />
              <span className="hidden md:inline text-[11px] font-mono-code text-slate-400">Ctrl+K</span>
            </button>
          </MagneticButton>

          {/* Terminal Launcher Trigger */}
          <MagneticButton onMouseEnter={onPlayHover} onClick={() => { onPlayClick(); onOpenTerminal(); }}>
            <button
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-purple-950/40 hover:bg-purple-900/60 border border-purple-500/30 text-purple-300 text-xs font-mono-code transition-all"
              title="Open Terminal (~)"
            >
              <Terminal className="w-3.5 h-3.5 text-purple-400" />
              <span>CLI ~</span>
            </button>
          </MagneticButton>

          {/* Sound Toggle */}
          <MagneticButton onMouseEnter={onPlayHover} onClick={() => { onPlayClick(); onToggleSound(); }}>
            <button
              className={`p-2 rounded-full border transition-all ${
                soundEnabled
                  ? 'bg-cyan-950/40 border-cyan-500/40 text-cyan-400 hover:bg-cyan-900/60 shadow-lg shadow-cyan-500/10'
                  : 'bg-slate-900 border-white/10 text-slate-500 hover:text-slate-300'
              }`}
              title={soundEnabled ? 'Mute Sound FX' : 'Enable Sound FX'}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
            </button>
          </MagneticButton>
        </div>

        {/* Mobile Controls */}
        <div className="flex lg:hidden items-center gap-2">
          <button
            onClick={() => { onPlayClick(); onOpenGame(); }}
            className="p-2 rounded-full bg-slate-900 border border-emerald-500/40 text-emerald-400"
          >
            <Gamepad2 className="w-4 h-4" />
          </button>

          <button
            onClick={() => { onPlayClick(); toggleLang(); }}
            className="px-2.5 py-1.5 rounded-full bg-slate-900 border border-cyan-500/40 text-cyan-300 text-xs font-mono-code font-bold"
          >
            {lang.toUpperCase()}
          </button>

          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-xl bg-slate-900 border border-white/10 text-white"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-[#050816]/95 backdrop-blur-2xl border-b border-white/10 px-6 py-6"
          >
            <div className="flex flex-col gap-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="text-base font-space font-medium text-slate-200 hover:text-cyan-400 py-2 border-b border-white/5 transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <div className="flex items-center gap-3 pt-4">
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenCommandPalette(); }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-slate-900 border border-white/10 text-xs text-white"
                >
                  <Search className="w-4 h-4 text-cyan-400" /> Search (Ctrl+K)
                </button>
                <button
                  onClick={() => { setMobileMenuOpen(false); onOpenTerminal(); }}
                  className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-purple-900/50 border border-purple-500/40 text-xs text-purple-300 font-mono-code"
                >
                  <Terminal className="w-4 h-4 text-purple-400" /> CLI (~Key)
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.header>
  );
}
