'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink, Layers, Cpu, Database, AlertTriangle, CheckCircle2 } from 'lucide-react';
import { GithubIcon } from './Icons';
import { ProjectItem } from '@/data/portfolioData';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export default function ProjectModal({ project, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'architecture' | 'api' | 'database' | 'challenges'>('overview');

  const { lang } = useLanguage();

  if (!project) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[9999] flex items-center justify-center p-4 sm:p-6 overflow-y-auto">
        {/* Backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-[#050816]/85 backdrop-blur-2xl"
        />

        {/* Modal Window */}
        <motion.div
          initial={{ scale: 0.95, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.95, opacity: 0, y: 20 }}
          transition={{ type: 'spring', damping: 25, stiffness: 300 }}
          className="relative w-full max-w-4xl bg-[#0F172A] border border-purple-500/30 rounded-3xl shadow-2xl shadow-purple-950/60 overflow-hidden z-10 flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between px-6 py-4 border-b border-white/10 bg-slate-900/60">
            <div className="flex items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono-code bg-purple-900/50 text-purple-300 border border-purple-500/30">
                {project.category}
              </span>
              <h3 className="font-space text-lg font-bold text-white tracking-tight">
                {project.title}
              </h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-slate-800 text-slate-400 hover:text-white hover:bg-slate-700 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Tab Selection */}
          <div className="flex items-center gap-2 px-6 py-3 border-b border-white/5 bg-slate-950/40 overflow-x-auto">
            {[
              { id: 'overview', label: lang === 'uz' ? 'Umumiy' : 'Overview', icon: Layers },
              { id: 'architecture', label: lang === 'uz' ? 'Arxitektura' : 'Architecture', icon: Cpu },
              { id: 'api', label: 'API Specs', icon: ExternalLink },
              { id: 'database', label: lang === 'uz' ? 'Baza' : 'Database', icon: Database },
              { id: 'challenges', label: lang === 'uz' ? 'Muammolar' : 'Challenges & Solutions', icon: AlertTriangle },
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id as typeof activeTab)}
                  className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-medium transition-all shrink-0 ${
                    isActive
                      ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-500/20'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  {tab.label}
                </button>
              );
            })}
          </div>

          {/* Modal Content Body */}
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {activeTab === 'overview' && (
              <div className="space-y-6">
                <p className="text-slate-300 text-base leading-relaxed font-inter">
                  {project.overview[lang]}
                </p>

                {/* Metrics */}
                <div className="grid grid-cols-3 gap-4">
                  {project.metrics.map((m, i) => (
                    <div key={i} className="p-4 rounded-2xl bg-slate-900/60 border border-white/5 text-center">
                      <div className="text-2xl font-bold font-space text-cyan-400">{m.value}</div>
                      <div className="text-xs text-slate-400 font-mono-code uppercase mt-1">{m.label[lang]}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-mono-code text-slate-400 mb-3">
                    {lang === 'uz' ? 'Qo’llanilgan Texnologiyalar' : 'Technologies Employed'}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech) => (
                      <span key={tech} className="px-3 py-1.5 rounded-lg bg-slate-800 text-slate-200 text-xs font-mono-code border border-white/5">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'architecture' && (
              <div className="space-y-6">
                <p className="text-slate-300 leading-relaxed">
                  {project.architecture.description[lang]}
                </p>
                <div className="p-6 rounded-2xl bg-slate-900/80 border border-purple-500/20">
                  <h4 className="text-sm font-bold font-space text-purple-400 mb-4">
                    {lang === 'uz' ? 'Asosiy Arxitektura Qismlari' : 'Core Architectural Nodes & Flow'}
                  </h4>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {project.architecture.diagramComponents.map((comp, idx) => (
                      <div key={idx} className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 border border-white/5 text-slate-200 text-xs font-mono-code">
                        <span className="w-6 h-6 rounded-full bg-purple-600/30 text-purple-300 flex items-center justify-center font-bold">
                          {idx + 1}
                        </span>
                        {comp}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'api' && (
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <h4 className="text-sm font-bold font-space text-cyan-400">
                    Communication Protocol
                  </h4>
                  <span className="px-3 py-1 rounded-full bg-cyan-950 text-cyan-300 text-xs font-mono-code border border-cyan-500/30">
                    {project.apiDesign.protocol}
                  </span>
                </div>
                <div className="space-y-3">
                  {project.apiDesign.endpoints.map((ep, i) => (
                    <div key={i} className="p-4 rounded-xl bg-slate-900/60 border border-white/5 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                      <div className="flex items-center gap-3 font-mono-code text-xs">
                        <span className={`px-2.5 py-1 rounded font-bold ${
                          ep.method === 'GET' ? 'bg-emerald-950 text-emerald-400' :
                          ep.method === 'POST' ? 'bg-blue-950 text-blue-400' : 'bg-purple-950 text-purple-400'
                        }`}>
                          {ep.method}
                        </span>
                        <span className="text-white font-bold">{ep.path}</span>
                      </div>
                      <span className="text-xs text-slate-400">{ep.desc[lang]}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'database' && (
              <div className="space-y-6">
                <div>
                  <h4 className="text-xs uppercase tracking-wider font-mono-code text-slate-400 mb-2">Engine</h4>
                  <div className="text-lg font-bold font-space text-purple-400">{project.database.type}</div>
                </div>

                <div>
                  <h4 className="text-xs uppercase tracking-wider font-mono-code text-slate-400 mb-2">Key Data Entities & Tables</h4>
                  <div className="flex flex-wrap gap-2">
                    {project.database.tables.map((tbl) => (
                      <span key={tbl} className="px-3 py-1.5 rounded-xl bg-slate-900 border border-white/10 text-cyan-300 text-xs font-mono-code">
                        {tbl}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-slate-900/60 border border-white/5">
                  <h4 className="text-xs font-mono-code text-slate-400 mb-1 uppercase">Performance Optimization Strategy</h4>
                  <p className="text-sm text-slate-300">{project.database.optimization[lang]}</p>
                </div>
              </div>
            )}

            {activeTab === 'challenges' && (
              <div className="space-y-4">
                {project.challenges.map((c, i) => (
                  <div key={i} className="p-5 rounded-2xl bg-slate-900/60 border border-white/5 space-y-3">
                    <div className="flex items-start gap-3">
                      <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-mono-code text-amber-400 uppercase font-bold">{lang === 'uz' ? 'Muammo' : 'Challenge'} {i + 1}</div>
                        <div className="text-sm text-slate-200 mt-1">{c.problem[lang]}</div>
                      </div>
                    </div>

                    <div className="flex items-start gap-3 pt-3 border-t border-white/5">
                      <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0 mt-0.5" />
                      <div>
                        <div className="text-xs font-mono-code text-emerald-400 uppercase font-bold">{lang === 'uz' ? 'Muhandislik Yechimi' : 'Engineered Solution'}</div>
                        <div className="text-sm text-slate-300 mt-1">{c.solution[lang]}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Footer Action Links */}
          <div className="px-6 py-4 bg-slate-900/80 border-t border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-medium transition-colors"
              >
                <GithubIcon className="w-4 h-4" /> Source Code
              </a>
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-purple-600 to-cyan-500 hover:from-purple-500 hover:to-cyan-400 text-white text-xs font-bold transition-all shadow-lg shadow-purple-500/20"
              >
                <ExternalLink className="w-4 h-4" /> Live Demo
              </a>
            </div>
            <button
              onClick={onClose}
              className="text-xs text-slate-400 hover:text-white transition-colors"
            >
              {lang === 'uz' ? 'Yopish' : 'Close Window'}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
