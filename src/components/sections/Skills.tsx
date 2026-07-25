'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Cpu, Layout, Server, Database, Cloud, Code, Sparkles } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface SkillsProps {
  onPlayHover: () => void;
}

export default function Skills({ onPlayHover }: SkillsProps) {
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const { lang } = useLanguage();

  const activeCategory = PORTFOLIO_DATA.skills[activeCategoryIndex];

  const categoryIcons = [Layout, Server, Database, Cloud];

  return (
    <section id="skills" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Background Soft Glows */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-cyan-900/10 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono-code mb-4">
            <Cpu className="w-3.5 h-3.5 text-purple-400" /> {lang === 'uz' ? 'TEXNIK MAHORAT VA STACK' : 'TECHNICAL MASTERY & STACK'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            {lang === 'uz' ? 'Texnologiyalar va' : 'Specialized Tech Stack &' } <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              {lang === 'uz' ? 'Asosiy Ko’nikmalar' : 'Core Competencies'}
            </span>
          </h2>
        </div>

        {/* Category Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-12">
          {PORTFOLIO_DATA.skills.map((cat, idx) => {
            const Icon = categoryIcons[idx] || Code;
            const isActive = activeCategoryIndex === idx;
            return (
              <button
                key={idx}
                onClick={() => {
                  onPlayHover();
                  setActiveCategoryIndex(idx);
                }}
                onMouseEnter={onPlayHover}
                className={`flex items-center gap-2.5 px-5 py-3 rounded-2xl text-xs font-space font-bold transition-all duration-300 ${
                  isActive
                    ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-xl shadow-purple-600/30 scale-105'
                    : 'glass-panel text-slate-300 hover:text-white hover:bg-white/10'
                }`}
              >
                <Icon className="w-4 h-4" />
                {cat.category[lang]}
              </button>
            );
          })}
        </div>

        {/* Skills Cards Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategoryIndex}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {activeCategory.skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3, delay: index * 0.08 }}
                onMouseEnter={onPlayHover}
                className="glass-card p-6 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-purple-500/50 hover:shadow-[0_0_30px_rgba(124,58,237,0.25)]"
              >
                {/* Glowing Top Corner Accent */}
                <div
                  className="absolute top-0 right-0 w-24 h-24 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-30 transition-opacity"
                  style={{ backgroundColor: skill.color }}
                />

                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-bold text-white shadow-lg"
                      style={{ backgroundColor: `${skill.color}25`, border: `1px solid ${skill.color}50` }}
                    >
                      <Sparkles className="w-5 h-5" style={{ color: skill.color }} />
                    </div>
                    <div>
                      <h3 className="font-space text-lg font-bold text-white group-hover:text-cyan-300 transition-colors">
                        {skill.name}
                      </h3>
                      <span className="text-[10px] font-mono-code text-slate-400">
                        {lang === 'uz' ? 'Tajriba: ' : 'Experience: '}{skill.experience}
                      </span>
                    </div>
                  </div>

                  <span className="text-sm font-mono-code font-bold text-cyan-400">
                    {skill.level}%
                  </span>
                </div>

                <p className="text-xs text-slate-300 leading-relaxed mb-4 font-inter">
                  {skill.description[lang]}
                </p>

                {/* Animated Level Bar */}
                <div className="w-full h-1.5 bg-slate-900 rounded-full overflow-hidden border border-white/5 p-[1px]">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${skill.level}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 1, ease: 'easeOut', delay: index * 0.1 }}
                    className="h-full rounded-full shadow-[0_0_10px_rgba(34,211,238,0.5)]"
                    style={{
                      background: `linear-gradient(90deg, #7C3AED 0%, ${skill.color} 100%)`,
                    }}
                  />
                </div>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}
