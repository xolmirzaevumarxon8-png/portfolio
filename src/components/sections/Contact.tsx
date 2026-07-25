'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import confetti from 'canvas-confetti';
import { Mail, Send, Download, CheckCircle, Sparkles } from 'lucide-react';
import { GithubIcon, TelegramIcon, InstagramIcon } from '../ui/Icons';
import { PORTFOLIO_DATA } from '@/data/portfolioData';
import MagneticButton from '../ui/MagneticButton';
import ProjectEstimator from '../ui/ProjectEstimator';
import { useLanguage } from '@/context/LanguageContext';

interface ContactProps {
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function Contact({ onPlayHover, onPlayClick }: ContactProps) {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const { lang } = useLanguage();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    onPlayClick();
    setIsSubmitting(true);

    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });

      // Trigger Confetti Explosion
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#7C3AED', '#3B82F6', '#22D3EE'],
      });

      setSubmitted(true);
      setFormData({ name: '', email: '', subject: '', message: '' });
    } catch {
      // Ignore
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-purple-900/15 rounded-full blur-[200px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono-code mb-4">
            <Mail className="w-3.5 h-3.5 text-purple-400" /> {lang === 'uz' ? 'MULOQOT VA KALKULYATOR' : 'INITIATE DIALOGUE'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            {lang === 'uz' ? 'Birgalikda Ajoyib' : 'Let’s Build Something' } <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              {lang === 'uz' ? 'Loyiha Barpo Etamiz' : 'Extraordinary Together'}
            </span>
          </h2>
        </div>

        {/* Interactive Scope & Estimate Calculator Widget */}
        <ProjectEstimator />

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Channels & Links */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 space-y-6"
          >
            <div className="glass-panel p-8 rounded-3xl border border-white/10 space-y-6">
              <h3 className="text-2xl font-bold font-space text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-cyan-400" /> {lang === 'uz' ? 'To’g’ridan-To’g’ri Aloqa' : 'Direct Channels'}
              </h3>
              <p className="text-slate-300 text-sm leading-relaxed font-inter">
                {lang === 'uz'
                  ? 'Veb-loyihangiz, buyurtma yoki jamoada ishlash taklifingiz bo’lsa, menga Telegram, Instagram yoki pochta orqali yozishingiz mumkin. Barcha xabarlar Telegramimga keladi!'
                  : 'Whether you have a web project, freelance work, or team opportunity, feel free to contact me via Telegram, Instagram, or email.'}
              </p>

              <div className="space-y-4 pt-4 border-t border-white/10">
                <a
                  href={`mailto:${PORTFOLIO_DATA.developer.socials.email}`}
                  onMouseEnter={onPlayHover}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-slate-900/60 border border-white/5 hover:border-purple-500/40 text-slate-200 hover:text-white transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-purple-600/20 text-purple-300 flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-[10px] text-slate-400 font-mono-code uppercase">Email</div>
                    <div className="text-sm font-mono-code font-bold text-cyan-300">{PORTFOLIO_DATA.developer.socials.email}</div>
                  </div>
                </a>

                <div className="grid grid-cols-2 gap-3">
                  <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
                    <a
                      href={PORTFOLIO_DATA.developer.socials.telegram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-slate-900 border border-white/10 text-xs font-space font-bold text-slate-200 hover:text-white hover:border-cyan-500/40 transition-all"
                    >
                      <TelegramIcon className="w-4 h-4 text-cyan-400" /> Telegram (@EASLC34)
                    </a>
                  </MagneticButton>

                  <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
                    <a
                      href={PORTFOLIO_DATA.developer.socials.instagram}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-slate-900 border border-white/10 text-xs font-space font-bold text-slate-200 hover:text-white hover:border-rose-500/40 transition-all"
                    >
                      <InstagramIcon className="w-4 h-4 text-rose-400" /> Instagram
                    </a>
                  </MagneticButton>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
                    <a
                      href={PORTFOLIO_DATA.developer.socials.github}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-slate-900 border border-white/10 text-xs font-space font-bold text-slate-200 hover:text-white hover:border-purple-500/40 transition-all"
                    >
                      <GithubIcon className="w-4 h-4 text-purple-400" /> GitHub
                    </a>
                  </MagneticButton>

                  <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
                    <a
                      href={PORTFOLIO_DATA.developer.socials.resume}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-center gap-2 p-3.5 rounded-2xl bg-purple-950/60 border border-purple-500/30 text-xs font-space font-bold text-purple-300 hover:text-white transition-all"
                    >
                      <Download className="w-4 h-4 text-purple-400" /> {lang === 'uz' ? 'Rezyume PDF' : 'Resume PDF'}
                    </a>
                  </MagneticButton>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Glassmorphism Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-7 glass-panel p-8 sm:p-10 rounded-3xl border border-purple-500/30 relative overflow-hidden"
          >
            {submitted ? (
              <div className="py-16 flex flex-col items-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/40 text-emerald-400 flex items-center justify-center">
                  <CheckCircle className="w-8 h-8" />
                </div>
                <h3 className="text-2xl font-bold font-space text-white">
                  {lang === 'uz' ? 'Xabaringiz Telegramga Yuborildi!' : 'Message Sent to Telegram!'}
                </h3>
                <p className="text-slate-300 text-sm max-w-md">
                  {lang === 'uz' ? 'Murojaatingiz uchun rahmat. Umarxon Xolmirzaev Telegramizga habaringiz yetib bordi, tez orada javob beradi.' : 'Thank you for reaching out. Your message has been routed to Telegram.'}
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-6 py-2.5 rounded-xl bg-slate-800 text-xs font-mono-code text-cyan-400 hover:text-white mt-4"
                >
                  {lang === 'uz' ? 'Yangi Xabar Yuborish' : 'Send Another Message'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid sm:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs font-mono-code text-slate-300 uppercase mb-2">
                      {lang === 'uz' ? 'Ismingiz' : 'Your Name'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Jasurbek"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-inter text-sm transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono-code text-slate-300 uppercase mb-2">
                      {lang === 'uz' ? 'Email yoki Telegramingiz' : 'Your Email / Telegram'}
                    </label>
                    <input
                      type="text"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. @telegram_user / email@mail.com"
                      className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-inter text-sm transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-slate-300 uppercase mb-2">
                    {lang === 'uz' ? 'Mavzu / Loyiha Yo’nalishi' : 'Subject / Project Scope'}
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.subject}
                    onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                    placeholder="e.g. React & Next.js Web App Development"
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-inter text-sm transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-mono-code text-slate-300 uppercase mb-2">
                    {lang === 'uz' ? 'Xabar Matni va Tafsilotlar' : 'Message Details'}
                  </label>
                  <textarea
                    rows={5}
                    required
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Loyihangiz yoki taklifingiz bo'yicha ma'lumot qoldiring..."
                    className="w-full px-4 py-3 rounded-xl bg-slate-900/80 border border-white/10 text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 font-inter text-sm transition-colors"
                  />
                </div>

                <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick} className="w-full">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full py-4 rounded-2xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-space font-bold text-sm flex items-center justify-center gap-2 shadow-xl shadow-purple-600/30 hover:shadow-purple-500/50 transition-all disabled:opacity-50"
                  >
                    {isSubmitting ? (
                      <span>{lang === 'uz' ? 'Telegramga Yuborilmoqda...' : 'Transmitting...'}</span>
                    ) : (
                      <>
                        <Send className="w-4 h-4" /> {lang === 'uz' ? 'Xabarni Yuborish (Telegram Alert)' : 'Send Message'}
                      </>
                    )}
                  </button>
                </MagneticButton>
              </form>
            )}
          </motion.div>

        </div>

      </div>
    </section>
  );
}
