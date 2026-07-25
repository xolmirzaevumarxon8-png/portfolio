'use client';

import { motion } from 'framer-motion';
import { User, Award, Code2, Sparkles, MapPin, Briefcase, CheckCircle2 } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface AboutProps {
  onPlayHover: () => void;
}

export default function About({ onPlayHover }: AboutProps) {
  const { lang } = useLanguage();
  const dev = PORTFOLIO_DATA.developer;

  return (
    <section id="about" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Glow Effects */}
      <div className="absolute top-1/3 left-0 w-96 h-96 bg-purple-900/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-10 right-0 w-96 h-96 bg-blue-900/10 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono-code mb-4">
            <User className="w-3.5 h-3.5 text-cyan-400" /> {lang === 'uz' ? 'SHAXSIY PROFIL' : 'EXECUTIVE SUMMARY'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            {lang === 'uz' ? 'Dasturlash San’ati va' : 'Architecting Digital Solutions'} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              {lang === 'uz' ? 'Yuqori Sifatli Kod' : 'With Uncompromising Quality'}
            </span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Glass Card Bio */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            onMouseEnter={onPlayHover}
            className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-white/10 flex flex-col justify-between"
          >
            <div>
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-purple-600 to-cyan-400 p-[1px]">
                  <div className="w-full h-full bg-[#0F172A] rounded-[15px] flex items-center justify-center">
                    <Code2 className="w-6 h-6 text-cyan-400" />
                  </div>
                </div>
                <div>
                  <h3 className="text-2xl font-bold font-space text-white">{dev.name}</h3>
                  <p className="text-xs text-purple-400 font-mono-code">{dev.title[lang]}</p>
                </div>
              </div>

              <p className="text-slate-300 text-base leading-relaxed mb-6 font-inter">
                {dev.bio[lang]}
              </p>

              {/* Quality Checklist */}
              <div className="grid sm:grid-cols-2 gap-3 pt-6 border-t border-white/10 text-xs font-mono-code text-slate-300">
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>{lang === 'uz' ? 'Toza & Modulli Kod Layout' : 'Clean & Modular Architecture'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{lang === 'uz' ? 'REST API & JSON Integratsiya' : 'REST API & Async Data Integration'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-purple-400 shrink-0" />
                  <span>{lang === 'uz' ? '100% Responsiv Interfeys' : '100% Fluid Mobile Responsiveness'}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-amber-400 shrink-0" />
                  <span>{lang === 'uz' ? 'Algoritm O’quv Markazi' : 'Algoritm Learning Center Certified'}</span>
                </div>
              </div>
            </div>

            <div className="pt-8 flex items-center justify-between text-xs font-mono-code text-slate-400">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-cyan-400" /> {dev.location[lang]}
              </span>
              <span className="flex items-center gap-1.5 text-emerald-400">
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" /> {dev.status[lang]}
              </span>
            </div>
          </motion.div>

          {/* Right Column: Key Metric Numbers */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4"
          >
            <div className="glass-card p-6 rounded-3xl border border-white/10 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-purple-950/60 border border-purple-500/40 text-purple-400 flex items-center justify-center shrink-0">
                <Briefcase className="w-7 h-7" />
              </div>
              <div>
                <div className="text-3xl font-black font-space text-white">{dev.experienceYears}+ YEAR</div>
                <div className="text-xs text-slate-400 font-mono-code uppercase mt-1">
                  {lang === 'uz' ? 'Dasturlash Tajribasi' : 'Practical Development Experience'}
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-white/10 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-cyan-950/60 border border-cyan-500/40 text-cyan-400 flex items-center justify-center shrink-0">
                <Award className="w-7 h-7" />
              </div>
              <div>
                <div className="text-3xl font-black font-space text-white">{dev.completedProjects}+ PROJECTS</div>
                <div className="text-xs text-slate-400 font-mono-code uppercase mt-1">
                  {lang === 'uz' ? 'Yaratilgan Amaliy Loyihalar' : 'Completed Web Applications'}
                </div>
              </div>
            </div>

            <div className="glass-card p-6 rounded-3xl border border-white/10 flex items-center gap-5">
              <div className="w-14 h-14 rounded-2xl bg-emerald-950/60 border border-emerald-500/40 text-emerald-400 flex items-center justify-center shrink-0">
                <Sparkles className="w-7 h-7" />
              </div>
              <div>
                <div className="text-3xl font-black font-space text-white">100% CLEAN</div>
                <div className="text-xs text-slate-400 font-mono-code uppercase mt-1">
                  {lang === 'uz' ? 'Sifatli & Standart Kod' : 'Quality Code Standard'}
                </div>
              </div>
            </div>
          </motion.div>

        </div>

      </div>
    </section>
  );
}
