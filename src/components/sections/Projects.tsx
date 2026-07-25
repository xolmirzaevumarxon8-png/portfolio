'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import { Layers, ExternalLink, Cpu } from 'lucide-react';
import { GithubIcon } from '../ui/Icons';
import { PORTFOLIO_DATA, ProjectItem } from '@/data/portfolioData';
import ProjectModal from '../ui/ProjectModal';
import MagneticButton from '../ui/MagneticButton';
import { useLanguage } from '@/context/LanguageContext';

interface ProjectsProps {
  onPlayHover: () => void;
  onPlayClick: () => void;
}

export default function Projects({ onPlayHover, onPlayClick }: ProjectsProps) {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [activeFilter, setActiveFilter] = useState<'All' | 'Full Stack' | 'Distributed Systems' | 'Web3' | 'AI & ML'>('All');

  const { lang } = useLanguage();

  const filters = ['All', 'Full Stack', 'Distributed Systems', 'Web3', 'AI & ML'] as const;

  const filteredProjects = PORTFOLIO_DATA.projects.filter(
    (p) => activeFilter === 'All' || p.category === activeFilter
  );

  return (
    <section id="projects" className="relative py-28 bg-[#050816] overflow-hidden border-t border-white/5">
      {/* Background Soft Radial */}
      <div className="absolute top-1/4 right-0 w-[500px] h-[500px] bg-purple-600/10 rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col items-center text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-cyan-950/50 border border-cyan-500/30 text-cyan-300 text-xs font-mono-code mb-4">
            <Layers className="w-3.5 h-3.5 text-purple-400" /> {lang === 'uz' ? 'ASOSIY LOYIHALAR' : 'FLAGSHIP ARCHITECTURES'}
          </div>
          <h2 className="text-4xl sm:text-5xl font-black font-space text-white tracking-tight">
            {lang === 'uz' ? 'Tanlangan Loyihalar va' : 'Featured Projects &' } <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              {lang === 'uz' ? 'Katta Tizimlar' : 'High-Throughput Systems'}
            </span>
          </h2>
        </div>

        {/* Filter Categories */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-14">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => {
                onPlayClick();
                setActiveFilter(filter);
              }}
              onMouseEnter={onPlayHover}
              className={`px-5 py-2.5 rounded-2xl text-xs font-space font-bold transition-all ${
                activeFilter === filter
                  ? 'bg-gradient-to-r from-purple-600 to-cyan-500 text-white shadow-lg shadow-purple-600/30'
                  : 'glass-panel text-slate-300 hover:text-white hover:bg-white/10'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div className="grid lg:grid-cols-2 gap-8">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              onMouseEnter={onPlayHover}
              className="glass-card rounded-3xl border border-white/10 overflow-hidden flex flex-col justify-between group hover:border-purple-500/40 hover:shadow-[0_0_35px_rgba(124,58,237,0.25)] transition-all"
            >
              {/* Project Image Showcase */}
              <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-700 brightness-90 group-hover:brightness-100"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A] via-[#0F172A]/40 to-transparent" />

                {/* Top Badges */}
                <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                  <span className="px-3 py-1 rounded-full bg-slate-900/80 backdrop-blur-md border border-white/10 text-xs font-mono-code text-cyan-300">
                    {project.category}
                  </span>
                </div>
              </div>

              {/* Card Body */}
              <div className="p-6 sm:p-8 space-y-6 flex-1 flex flex-col justify-between">
                <div>
                  <h3 className="text-2xl font-bold font-space text-white group-hover:text-cyan-300 transition-colors mb-2">
                    {project.title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed font-inter">
                    {project.tagline[lang]}
                  </p>
                </div>

                {/* Metrics Callout */}
                <div className="grid grid-cols-3 gap-2 py-3 px-4 rounded-2xl bg-slate-900/80 border border-white/5 text-center">
                  {project.metrics.map((m, i) => (
                    <div key={i}>
                      <div className="text-sm sm:text-base font-bold font-space text-cyan-400">{m.value}</div>
                      <div className="text-[10px] text-slate-400 font-mono-code uppercase">{m.label[lang]}</div>
                    </div>
                  ))}
                </div>

                {/* Tech Stack Badges */}
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span key={tech} className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 text-xs font-mono-code border border-white/5">
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-white/10">
                  <button
                    onClick={() => {
                      onPlayClick();
                      setSelectedProject(project);
                    }}
                    className="flex items-center gap-2 text-xs font-mono-code text-cyan-400 hover:text-white font-bold transition-colors"
                  >
                    <Cpu className="w-4 h-4 text-purple-400" /> {lang === 'uz' ? 'Arxitektura va API Tafsiloti' : 'Deep Dive Architecture & API'}
                  </button>

                  <div className="flex items-center gap-3">
                    <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white transition-colors flex items-center justify-center"
                        title="GitHub Repository"
                      >
                        <GithubIcon className="w-4 h-4" />
                      </a>
                    </MagneticButton>

                    <MagneticButton onMouseEnter={onPlayHover} onClick={onPlayClick}>
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white transition-colors shadow-lg shadow-purple-600/30 flex items-center justify-center"
                        title="Live Demo"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </MagneticButton>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

      </div>

      {/* Project Deep Dive Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
