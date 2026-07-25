'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal as TerminalIcon, X, Maximize2, Minimize2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface TerminalModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface CommandLog {
  id: string;
  command: string;
  output: React.ReactNode;
}

export default function TerminalModal({ isOpen, onClose }: TerminalModalProps) {
  const [input, setInput] = useState('');
  const [logs, setLogs] = useState<CommandLog[]>([
    {
      id: 'welcome',
      command: 'welcome',
      output: (
        <div className="text-cyan-400 space-y-1">
          <div>XOLMIRZAEV UMARXON ARCHITECTURE CLI v2.4.0 (x86_64-linux)</div>
          <div>Type <span className="text-purple-400 font-bold">&apos;help&apos;</span> to list available commands.</div>
        </div>
      ),
    },
  ]);

  const [isMaximized, setIsMaximized] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input when opened
  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    }
  }, [isOpen]);

  // Keyboard shortcut listener (~ or Esc)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === '`' || e.key === '~') {
        e.preventDefault();
        if (isOpen) onClose();
      }
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Scroll to bottom on output change
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [logs]);

  const handleExecute = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = input.trim();
    if (!trimmed) return;

    const cmd = trimmed.toLowerCase();
    let result: React.ReactNode = null;

    switch (cmd) {
      case 'help':
        result = (
          <div className="space-y-1 text-slate-300">
            <div className="text-purple-400 font-bold mb-1">Available Terminal Commands:</div>
            <div><span className="text-cyan-400 w-24 inline-block font-mono">about</span> - Display professional summary & bio</div>
            <div><span className="text-cyan-400 w-24 inline-block font-mono">skills</span> - List technical capabilities & stack breakdown</div>
            <div><span className="text-cyan-400 w-24 inline-block font-mono">projects</span> - Display featured architecture projects</div>
            <div><span className="text-cyan-400 w-24 inline-block font-mono">github</span> - Show GitHub statistics & repositories</div>
            <div><span className="text-cyan-400 w-24 inline-block font-mono">resume</span> - Get link to download official resume PDF</div>
            <div><span className="text-cyan-400 w-24 inline-block font-mono">contact</span> - Display contact details & social channels</div>
            <div><span className="text-cyan-400 w-24 inline-block font-mono">clear</span> - Clear terminal logs screen</div>
            <div><span className="text-cyan-400 w-24 inline-block font-mono">help</span> - Display this help menu</div>
          </div>
        );
        break;

      case 'about':
        result = (
          <div className="space-y-2 text-slate-300">
            <div className="text-purple-400 font-bold">{PORTFOLIO_DATA.developer.name} - {PORTFOLIO_DATA.developer.title.en}</div>
            <div>{PORTFOLIO_DATA.developer.bio.en}</div>
            <div className="text-cyan-400 font-mono text-xs">Status: {PORTFOLIO_DATA.developer.status.en}</div>
          </div>
        );
        break;

      case 'skills':
        result = (
          <div className="space-y-3 text-slate-300">
            {PORTFOLIO_DATA.skills.map((cat, i) => (
              <div key={i}>
                <div className="text-cyan-400 font-bold">{cat.category.en}:</div>
                <div className="text-slate-400 text-xs font-mono pl-4">
                  {cat.skills.map((s) => s.name).join(' • ')}
                </div>
              </div>
            ))}
          </div>
        );
        break;

      case 'projects':
        result = (
          <div className="space-y-2 text-slate-300">
            <div className="text-purple-400 font-bold">Featured Flagship Projects:</div>
            {PORTFOLIO_DATA.projects.map((p, i) => (
              <div key={i} className="pl-3 border-l-2 border-cyan-500/40">
                <div className="text-white font-bold">{p.title}</div>
                <div className="text-slate-400 text-xs">{p.tagline.en}</div>
                <div className="text-cyan-400 text-xs font-mono">{p.techStack.join(', ')}</div>
              </div>
            ))}
          </div>
        );
        break;

      case 'github':
        result = (
          <div className="space-y-1 text-slate-300">
            <div className="text-purple-400 font-bold">GitHub Telemetry (@{PORTFOLIO_DATA.githubStats.username}):</div>
            <div>Total Stars: <span className="text-cyan-400 font-mono">{PORTFOLIO_DATA.githubStats.totalStars}</span></div>
            <div>Followers: <span className="text-cyan-400 font-mono">{PORTFOLIO_DATA.githubStats.followers}</span></div>
            <div>Annual Contributions: <span className="text-cyan-400 font-mono">{PORTFOLIO_DATA.githubStats.contributionsThisYear}</span></div>
            <div>URL: <a href={PORTFOLIO_DATA.developer.socials.github} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{PORTFOLIO_DATA.developer.socials.github}</a></div>
          </div>
        );
        break;

      case 'resume':
        result = (
          <div className="text-slate-300">
            Opening Resume PDF: <a href={PORTFOLIO_DATA.developer.socials.resume} target="_blank" rel="noreferrer" className="text-cyan-400 underline font-mono">{PORTFOLIO_DATA.developer.socials.resume}</a>
          </div>
        );
        window.open(PORTFOLIO_DATA.developer.socials.resume, '_blank');
        break;

      case 'contact':
        result = (
          <div className="space-y-1 text-slate-300">
            <div className="text-purple-400 font-bold">Direct Channels:</div>
            <div>Email: <span className="text-cyan-400 font-mono">{PORTFOLIO_DATA.developer.socials.email}</span></div>
            <div>LinkedIn: <a href={PORTFOLIO_DATA.developer.socials.linkedin} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{PORTFOLIO_DATA.developer.socials.linkedin}</a></div>
            <div>Telegram: <a href={PORTFOLIO_DATA.developer.socials.telegram} target="_blank" rel="noreferrer" className="text-cyan-400 underline">{PORTFOLIO_DATA.developer.socials.telegram}</a></div>
          </div>
        );
        break;

      case 'clear':
        setLogs([]);
        setInput('');
        return;

      default:
        result = (
          <div className="text-rose-400">
            Command not recognized: &apos;{trimmed}&apos;. Type <span className="text-purple-400 font-bold">&apos;help&apos;</span> for a list of valid commands.
          </div>
        );
        break;
    }

    setLogs((prev) => [
      ...prev,
      {
        id: Math.random().toString(),
        command: trimmed,
        output: result,
      },
    ]);
    setInput('');
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-[#050816]/85 backdrop-blur-2xl"
          />

          {/* Terminal Window */}
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className={`relative w-full ${
              isMaximized ? 'h-[92vh] max-w-none' : 'max-w-3xl h-[520px]'
            } bg-[#0A0E1A] border border-purple-500/40 rounded-2xl shadow-2xl shadow-purple-950/60 overflow-hidden flex flex-col z-10 font-mono-code text-sm`}
          >
            {/* Terminal Title Bar */}
            <div className="flex items-center justify-between px-4 py-3 bg-[#050816] border-b border-white/10 select-none">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 rounded-full bg-rose-500/80 cursor-pointer" onClick={onClose} />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" onClick={() => setIsMaximized(!isMaximized)} />
                <span className="ml-3 text-xs font-mono text-slate-400 flex items-center gap-1.5">
                  <TerminalIcon className="w-3.5 h-3.5 text-purple-400" /> umarxon-portfolio ~ (bash)
                </span>
              </div>

              <div className="flex items-center gap-2 text-slate-400">
                <button
                  onClick={() => setIsMaximized(!isMaximized)}
                  className="p-1 hover:text-white transition-colors"
                >
                  {isMaximized ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
                </button>
                <button onClick={onClose} className="p-1 hover:text-white transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Terminal Body Screen */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4">
              {logs.map((log) => (
                <div key={log.id} className="space-y-1.5">
                  {log.command !== 'welcome' && (
                    <div className="flex items-center gap-2 text-slate-400 text-xs">
                      <span className="text-emerald-400 font-bold">umarxon@portfolio</span>
                      <span className="text-slate-600">:</span>
                      <span className="text-cyan-400">~</span>
                      <span className="text-slate-600">$</span>
                      <span className="text-white font-mono">{log.command}</span>
                    </div>
                  )}
                  <div className="pl-2 border-l border-purple-500/20">{log.output}</div>
                </div>
              ))}

              {/* Active Prompt Line */}
              <form onSubmit={handleExecute} className="flex items-center gap-2 pt-2">
                <span className="text-emerald-400 font-bold text-xs">umarxon@portfolio</span>
                <span className="text-cyan-400 text-xs">~</span>
                <span className="text-slate-400 text-xs">$</span>
                <input
                  ref={inputRef}
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Type 'help' for commands..."
                  className="flex-1 bg-transparent text-cyan-300 font-mono focus:outline-none placeholder-slate-600"
                />
              </form>
              <div ref={bottomRef} />
            </div>

            {/* Bottom Status bar */}
            <div className="px-4 py-1.5 bg-[#050816] border-t border-white/5 flex items-center justify-between text-[11px] text-slate-400">
              <div className="flex items-center gap-3">
                <span className="text-purple-400">STATUS: ONLINE</span>
                <span>PRESS ESC TO CLOSE</span>
              </div>
              <span className="text-cyan-400">BASH 5.2</span>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
