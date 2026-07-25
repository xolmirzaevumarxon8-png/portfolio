'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronDown, ChevronUp, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface ExperienceProps {
  onPlayHover: () => void;
}

export default function Experience({ onPlayHover }: ExperienceProps) {
  const [expandedId, setExpandedId] = useState<string>(PORTFOLIO_DATA.experiences[0].id);

  const { lang } = useLanguage();

  const toggleExpand = (id: string) => {
    onPlayHover();
    setExpandedId((prev) => (prev === id ? '' : id));
  };

  return (
    <section id="experience" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-purple-900/15 rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono-code mb-4">
            <Briefcase className="w-3.5 h-3.5 text-cyan-400" /> {lang === 'uz' ? 'MEHNAT FAOLIYATI' : 'CAREER MILESTONES'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            {lang === 'uz' ? 'Ish Tajribasi va' : 'Work Experience &' } <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              {lang === 'uz' ? 'Arxitektura Rahbarligi' : 'Architectural Leadership'}
            </span>
          </h2>
        </div>

        {/* Vertical Animated Timeline */}
        <div className="relative pl-6 sm:pl-10 border-l border-white/10 space-y-8">
          {PORTFOLIO_DATA.experiences.map((exp, index) => {
            const isExpanded = expandedId === exp.id;
            return (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative"
              >
                {/* Timeline Dot Node */}
                <div
                  className="absolute -left-[31px] sm:-left-[47px] top-6 w-6 h-6 rounded-full border-2 border-[#050816] bg-purple-600 shadow-[0_0_15px_#7C3AED] flex items-center justify-center"
                  style={{ backgroundColor: exp.highlightColor }}
                >
                  <div className="w-2 h-2 rounded-full bg-white animate-ping" />
                </div>

                {/* Card Container */}
                <div
                  onMouseEnter={onPlayHover}
                  className={`glass-card p-6 sm:p-8 rounded-3xl border transition-all duration-300 ${
                    isExpanded
                      ? 'border-purple-500/40 shadow-[0_0_30px_rgba(124,58,237,0.2)]'
                      : 'border-white/10 hover:border-white/20'
                  }`}
                >
                  {/* Card Header Bar */}
                  <div
                    onClick={() => toggleExpand(exp.id)}
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer select-none"
                  >
                    <div>
                      <div className="flex items-center gap-3 mb-1">
                        <span className="px-3 py-1 rounded-full bg-purple-950/60 border border-purple-500/30 text-purple-300 font-mono-code text-xs">
                          {exp.type[lang]}
                        </span>
                        <span className="text-xs text-slate-400 font-mono-code flex items-center gap-1">
                          <Calendar className="w-3.5 h-3.5 text-cyan-400" /> {exp.period}
                        </span>
                      </div>

                      <h3 className="text-xl sm:text-2xl font-bold font-space text-white">
                        {exp.role[lang]} <span className="text-cyan-400">@ {exp.company}</span>
                      </h3>

                      <div className="text-xs text-slate-400 font-mono-code flex items-center gap-1 mt-1">
                        <MapPin className="w-3.5 h-3.5 text-slate-500" /> {exp.location}
                      </div>
                    </div>

                    <button
                      className="p-2 rounded-full bg-slate-900 border border-white/10 text-slate-300 hover:text-white shrink-0 self-start sm:self-center"
                    >
                      {isExpanded ? <ChevronUp className="w-5 h-5 text-cyan-400" /> : <ChevronDown className="w-5 h-5" />}
                    </button>
                  </div>

                  {/* Expandable Body */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.4 }}
                      className="mt-6 pt-6 border-t border-white/10 space-y-4"
                    >
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                        {exp.description[lang]}
                      </p>

                      <div>
                        <h4 className="text-xs font-mono-code uppercase tracking-wider text-slate-400 mb-3">
                          {lang === 'uz' ? 'Ershilgan Yutuqlar' : 'Key Achievements & Impact'}
                        </h4>
                        <ul className="space-y-2">
                          {exp.achievements.map((ach, i) => (
                            <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-slate-200">
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                              <span>{ach[lang]}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="pt-2">
                        <h4 className="text-xs font-mono-code uppercase tracking-wider text-slate-400 mb-2">
                          {lang === 'uz' ? 'Ishlatilgan Texnologiyalar' : 'Technologies Used'}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {exp.technologies.map((tech) => (
                            <span key={tech} className="px-3 py-1 rounded-lg bg-slate-900 text-slate-300 text-xs font-mono-code border border-white/5">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
