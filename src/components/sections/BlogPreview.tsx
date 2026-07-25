'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { BookOpen, Clock, Calendar, ArrowRight, X } from 'lucide-react';
import { PORTFOLIO_DATA, BlogPost } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface BlogPreviewProps {
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function BlogPreview({ onPlayHover, onPlayClick }: BlogPreviewProps) {
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null);
  const { lang } = useLanguage();

  return (
    <section id="blog" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Background Glow */}
      <div className="absolute top-1/2 right-10 w-80 h-80 bg-purple-900/10 rounded-full blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-purple-950/50 border border-purple-500/30 text-purple-300 text-xs font-mono-code mb-4">
            <BookOpen className="w-3.5 h-3.5 text-cyan-400" /> {lang === 'uz' ? 'BILIMLAR VA MAQOLALAR' : 'TECHNICAL ARTICLES'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            {lang === 'uz' ? 'Dasturlash va Veb-Arxitektura' : 'Insights & Engineering'} <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              {lang === 'uz' ? 'Bo’yicha Maqolalar' : 'Articles & Thoughts'}
            </span>
          </h2>
        </div>

        {/* Blog Post Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PORTFOLIO_DATA.blogs.map((post) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              onMouseEnter={onPlayHover}
              onClick={() => {
                onPlayClick();
                setSelectedPost(post);
              }}
              className="glass-card rounded-3xl border border-white/10 overflow-hidden cursor-pointer group flex flex-col justify-between"
            >
              {/* Article Cover Image */}
              <div className="relative h-48 w-full overflow-hidden">
                <Image
                  src={post.image}
                  alt={post.title[lang]}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050816] via-transparent to-transparent opacity-80" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-[11px] font-mono-code text-cyan-300">
                    {post.category}
                  </span>
                </div>
              </div>

              {/* Card Content */}
              <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <div className="flex items-center gap-4 text-xs font-mono-code text-slate-400 mb-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-purple-400" /> {post.date}
                    </span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-cyan-400" /> {post.readTime}
                    </span>
                  </div>

                  <h3 className="text-lg font-bold font-space text-white group-hover:text-cyan-300 transition-colors line-clamp-2">
                    {post.title[lang]}
                  </h3>

                  <p className="text-xs text-slate-300 line-clamp-3 mt-2 font-inter leading-relaxed">
                    {post.snippet[lang]}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/5 flex items-center justify-between">
                  <div className="flex items-center gap-1.5 flex-wrap">
                    {post.tags.map((t) => (
                      <span key={t} className="text-[10px] font-mono-code text-slate-400">
                        #{t}
                      </span>
                    ))}
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-cyan-400 group-hover:bg-purple-600 group-hover:text-white transition-all">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Article Detail Modal */}
      <AnimatePresence>
        {selectedPost && (
          <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedPost(null)}
              className="fixed inset-0 bg-[#050816]/90 backdrop-blur-2xl"
            />

            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative w-full max-w-3xl bg-[#0F172A] border border-purple-500/40 rounded-3xl p-6 sm:p-8 shadow-2xl z-10 max-h-[85vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelectedPost(null)}
                className="absolute top-6 right-6 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center gap-2 text-xs font-mono-code text-purple-400 mb-3">
                <span>{selectedPost.date}</span>
                <span>•</span>
                <span>{selectedPost.readTime}</span>
              </div>

              <h2 className="text-2xl sm:text-3xl font-bold font-space text-white mb-6">
                {selectedPost.title[lang]}
              </h2>

              <div className="prose prose-invert max-w-none text-slate-300 font-inter text-sm leading-relaxed space-y-4">
                <p>{selectedPost.content[lang]}</p>
              </div>

              <div className="mt-8 pt-6 border-t border-white/10 flex justify-end">
                <button
                  onClick={() => setSelectedPost(null)}
                  className="px-6 py-2.5 rounded-xl bg-purple-600 text-white font-space font-bold text-xs"
                >
                  {lang === 'uz' ? 'Yopish' : 'Close Article'}
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}
