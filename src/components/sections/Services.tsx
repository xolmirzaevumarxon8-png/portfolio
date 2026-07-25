'use client';

import { motion } from 'framer-motion';
import { Layers, Server, Sparkles, Activity, CheckCircle2, ArrowUpRight } from 'lucide-react';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface ServicesProps {
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function Services({ onPlayHover, onPlayClick }: ServicesProps) {
  const serviceIcons = [Layers, Server, Sparkles, Activity];

  const { lang } = useLanguage();

  return (
    <section id="services" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Background Soft Radial */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono-code mb-4">
            <Layers className="w-3.5 h-3.5 text-cyan-400" /> {lang === 'uz' ? 'XIZMATLAR VA IMKONIYATLAR' : 'EXPERTISE & CAPABILITIES'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            {lang === 'uz' ? 'Professional Xizmatlar va' : 'Specialized Services &' } <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              {lang === 'uz' ? 'Texnik Konsalting' : 'Architectural Consulting'}
            </span>
          </h2>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {PORTFOLIO_DATA.services.map((srv, index) => {
            const Icon = serviceIcons[index] || Layers;
            return (
              <motion.div
                key={srv.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                onMouseEnter={onPlayHover}
                className="glass-card p-8 rounded-3xl border border-white/10 relative overflow-hidden group hover:border-purple-500/40 hover:shadow-[0_0_35px_rgba(124,58,237,0.25)] flex flex-col justify-between"
              >
                {/* Background Gradient Hover Accent */}
                <div
                  className={`absolute inset-0 bg-gradient-to-br ${srv.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none`}
                />

                <div className="relative z-10 space-y-6">
                  {/* Icon & Title */}
                  <div className="flex items-center justify-between">
                    <div className="w-14 h-14 rounded-2xl bg-purple-600/20 border border-purple-500/40 flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform">
                      <Icon className="w-7 h-7" />
                    </div>
                    <span className="text-xs font-mono-code text-slate-500 uppercase tracking-widest">
                      SERVICE // 0{index + 1}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-2xl font-bold font-space text-white group-hover:text-cyan-300 transition-colors mb-3">
                      {srv.title[lang]}
                    </h3>
                    <p className="text-slate-300 text-sm leading-relaxed font-inter">
                      {srv.fullDesc[lang]}
                    </p>
                  </div>

                  {/* Deliverables Checklist */}
                  <div className="space-y-2.5 pt-4 border-t border-white/10">
                    <h4 className="text-xs font-mono-code text-slate-400 uppercase tracking-wider mb-3">
                      {lang === 'uz' ? 'Natijalar va Kafolatlar' : 'Key Deliverables'}
                    </h4>
                    {srv.deliverables.map((item, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-xs sm:text-sm text-slate-200">
                        <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                        <span>{item[lang]}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom CTA Link */}
                <div className="relative z-10 pt-6 mt-6 border-t border-white/5 flex items-center justify-between">
                  <a
                    href="#contact"
                    onClick={onPlayClick}
                    className="inline-flex items-center gap-2 text-xs font-mono-code text-cyan-400 font-bold hover:text-white transition-colors"
                  >
                    <span>{lang === 'uz' ? 'Loyiha Buyurtma Qilish' : 'Request Proposal'}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
