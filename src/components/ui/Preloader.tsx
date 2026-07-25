'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PORTFOLIO_DATA } from '@/data/portfolioData';

export default function Preloader({ onComplete }: { onComplete: () => void }) {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setTimeout(() => {
            setIsDone(true);
            setTimeout(onComplete, 700);
          }, 300);
          return 100;
        }
        const diff = Math.floor(Math.random() * 12) + 5;
        return Math.min(prev + diff, 100);
      });
    }, 60);

    return () => clearInterval(interval);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {!isDone && (
        <motion.div
          exit={{ y: '-100%', opacity: 0 }}
          transition={{ duration: 0.8, ease: [0.76, 0, 0.24, 1] }}
          className="fixed inset-0 z-[10000] bg-[#050816] flex flex-col items-center justify-center px-4"
        >
          {/* Glowing Background Radial */}
          <div className="absolute w-[500px] h-[500px] bg-purple-600/15 rounded-full blur-[120px] pointer-events-none" />

          {/* Core Content */}
          <div className="relative z-10 flex flex-col items-center max-w-sm w-full">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              className="text-4xl font-black font-space text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-400 mb-6 tracking-tight"
            >
              {PORTFOLIO_DATA.developer.name.toUpperCase()}
            </motion.div>

            {/* Progress Bar Container */}
            <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/10 p-[1px] mb-4">
              <motion.div
                className="h-full bg-gradient-to-r from-purple-600 via-blue-500 to-cyan-400 rounded-full shadow-[0_0_15px_#22D3EE]"
                style={{ width: `${progress}%` }}
                transition={{ ease: 'easeOut' }}
              />
            </div>

            {/* Percentage & Status */}
            <div className="w-full flex items-center justify-between text-xs font-mono-code">
              <span className="text-slate-400 tracking-wider">
                INITIALIZING CORE...
              </span>
              <span className="text-cyan-400 font-bold">{progress}%</span>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
