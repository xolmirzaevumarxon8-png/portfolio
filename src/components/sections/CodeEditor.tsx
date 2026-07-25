'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, Copy, Check, FileCode, Play, Terminal } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

interface CodeEditorProps {
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function CodeEditor({ onPlayHover, onPlayClick }: CodeEditorProps) {
  const [copied, setCopied] = useState(false);
  const [typedCode, setTypedCode] = useState('');
  const fullCode = PORTFOLIO_DATA.codeSnippet.code;

  useEffect(() => {
    let index = 0;
    const interval = setInterval(() => {
      if (index < fullCode.length) {
        setTypedCode(fullCode.slice(0, index + 1));
        index += 3; // Typing speed step
      } else {
        clearInterval(interval);
      }
    }, 15);

    return () => clearInterval(interval);
  }, [fullCode]);

  const handleCopy = () => {
    onPlayClick();
    navigator.clipboard.writeText(fullCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="code" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Soft Glow */}
      <div className="absolute top-1/2 left-1/3 w-96 h-96 bg-purple-900/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono-code mb-4">
            <Code2 className="w-3.5 h-3.5 text-cyan-400" /> INTERACTIVE SOURCE ENGINE
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            VS Code Interactive <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              Developer Profile Module
            </span>
          </h2>
        </div>

        {/* VS Code Window Container */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          onMouseEnter={onPlayHover}
          className="glass-panel rounded-3xl border border-purple-500/30 overflow-hidden shadow-2xl shadow-purple-950/60"
        >
          {/* Editor Header Bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#0A0E1A] border-b border-white/10 select-none">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
              </div>

              {/* Active Tab */}
              <div className="flex items-center gap-2 px-3 py-1 rounded-lg bg-slate-900 border border-white/10 text-xs font-mono-code text-cyan-300">
                <FileCode className="w-3.5 h-3.5 text-cyan-400" />
                <span>{PORTFOLIO_DATA.codeSnippet.fileName}</span>
              </div>
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3">
              <button
                onClick={handleCopy}
                className="flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-mono-code text-slate-300 hover:text-white transition-colors"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-cyan-400" />}
                <span>{copied ? 'Copied!' : 'Copy Snippet'}</span>
              </button>
            </div>
          </div>

          {/* Code Typing Area */}
          <div className="p-6 bg-[#070B14] font-mono-code text-xs sm:text-sm overflow-x-auto min-h-[420px] text-slate-200 leading-relaxed">
            <pre>
              <code>{typedCode}</code>
              <span className="inline-block w-2 h-4 bg-cyan-400 animate-pulse ml-0.5" />
            </pre>
          </div>

          {/* Footer Bar */}
          <div className="px-4 py-2 bg-[#0A0E1A] border-t border-white/10 flex items-center justify-between text-[11px] font-mono-code text-slate-400">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1.5 text-emerald-400">
                <Play className="w-3 h-3 fill-emerald-400" /> Compiled TypeScript 5.4
              </span>
              <span>UTF-8</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="text-purple-400">LN 38, COL 12</span>
              <span>Spaces: 2</span>
            </div>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
