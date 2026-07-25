'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ArrowRight, X, Terminal, Volume2, Download, ExternalLink, Code, Layers, User, Briefcase, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  onOpenTerminal: () => void;
  onToggleSound: () => void;
}

export default function CommandPalette({
  isOpen,
  onClose,
  onOpenTerminal,
  onToggleSound,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');

  // Keyboard hotkey listener for Ctrl+K / Cmd+K
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        if (isOpen) onClose();
        else {
          // Open handled by parent or state
        }
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  const items = [
    { name: 'Jump to Hero', category: 'Navigation', icon: User, action: () => { window.location.href = '#hero'; onClose(); } },
    { name: `About ${PORTFOLIO_DATA.developer.name}`, category: 'Navigation', icon: User, action: () => { window.location.href = '#about'; onClose(); } },
    { name: 'Skills & Stack', category: 'Navigation', icon: Code, action: () => { window.location.href = '#skills'; onClose(); } },
    { name: 'Experience Timeline', category: 'Navigation', icon: Briefcase, action: () => { window.location.href = '#experience'; onClose(); } },
    { name: 'Featured Projects', category: 'Navigation', icon: Layers, action: () => { window.location.href = '#projects'; onClose(); } },
    { name: 'Interactive Code Editor', category: 'Navigation', icon: Code, action: () => { window.location.href = '#code'; onClose(); } },
    { name: 'Services Offered', category: 'Navigation', icon: Layers, action: () => { window.location.href = '#services'; onClose(); } },
    { name: 'Contact Me', category: 'Navigation', icon: Mail, action: () => { window.location.href = '#contact'; onClose(); } },
    { name: 'Launch Terminal (~)', category: 'System Action', icon: Terminal, action: () => { onClose(); onOpenTerminal(); } },
    { name: 'Toggle Sound Effects', category: 'System Action', icon: Volume2, action: () => { onToggleSound(); onClose(); } },
    { name: 'Download Resume (PDF)', category: 'Document', icon: Download, action: () => { window.open(PORTFOLIO_DATA.developer.socials.resume, '_blank'); onClose(); } },
    { name: 'GitHub Profile', category: 'External', icon: ExternalLink, action: () => { window.open(PORTFOLIO_DATA.developer.socials.github, '_blank'); onClose(); } },
  ];

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase()) ||
    item.category.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-start justify-center pt-20 px-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050816]/80 backdrop-blur-xl"
          />

          {/* Modal Box */}
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: -20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: -20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="relative w-full max-w-2xl bg-[#0F172A] border border-purple-500/30 rounded-2xl shadow-2xl shadow-purple-950/50 overflow-hidden z-10"
          >
            {/* Input Bar */}
            <div className="flex items-center px-4 py-3.5 border-b border-white/10 bg-slate-900/50">
              <Search className="w-5 h-5 text-cyan-400 mr-3" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Type a command or search section (e.g. Projects, Skills, Resume)..."
                className="w-full bg-transparent text-white placeholder-slate-400 text-sm focus:outline-none font-space"
                autoFocus
              />
              <button
                onClick={onClose}
                className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-96 overflow-y-auto p-2">
              {filteredItems.length === 0 ? (
                <div className="py-12 text-center text-slate-400 text-xs font-mono-code">
                  No matching commands found for &quot;{query}&quot;
                </div>
              ) : (
                filteredItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={index}
                      onClick={item.action}
                      className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-purple-950/40 hover:border-purple-500/20 border border-transparent text-left group transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center group-hover:bg-purple-600/20 group-hover:text-purple-300 text-slate-400 transition-colors">
                          <Icon className="w-4 h-4" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-slate-200 group-hover:text-white">
                            {item.name}
                          </div>
                          <div className="text-[10px] text-slate-400 font-mono-code uppercase">
                            {item.category}
                          </div>
                        </div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-1 transition-all" />
                    </button>
                  );
                })
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-4 py-2 bg-slate-900/80 border-t border-white/5 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
              <span>Press <kbd className="px-1.5 py-0.5 rounded bg-slate-800 text-cyan-400">Esc</kbd> to close</span>
              <span>Navigation & System Commands</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
