'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Calculator, Check, Sparkles, Globe, Cpu, Layers, Rocket } from 'lucide-react';
import { useLanguage } from '@/context/LanguageContext';
import MagneticButton from './MagneticButton';

interface OptionItem {
  id: string;
  name: { en: string; uz: string };
  price: number;
  icon: React.ComponentType<{ className?: string }>;
}

export default function ProjectEstimator() {
  const { lang } = useLanguage();

  const [selectedType, setSelectedType] = useState<string>('saas');
  const [selectedSpeed, setSelectedSpeed] = useState<string>('standard');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['design', 'auth']);

  const projectTypes: OptionItem[] = [
    { id: 'saas', name: { en: 'Full Stack SaaS Application', uz: 'Full Stack SaaS Ilova' }, price: 2500, icon: Layers },
    { id: '3d', name: { en: 'Creative 3D WebGL Experience', uz: 'Kreativ 3D WebGL Tajribasi' }, price: 2000, icon: Sparkles },
    { id: 'web3', name: { en: 'Web3 DEX & Real-time Platform', uz: 'Web3 Birja va Real-vaqt Platformasi' }, price: 3000, icon: Globe },
    { id: 'api', name: { en: 'Microservices & Cloud Backend', uz: 'Mikroxizmatlar va Bulutli Backend' }, price: 1800, icon: Cpu },
  ];

  const speeds = [
    { id: 'express', name: { en: 'Express Delivery (2-3 Weeks)', uz: 'Tezlashtirilgan (2-3 Hafta)' }, price: 800 },
    { id: 'standard', name: { en: 'Standard Pace (4-6 Weeks)', uz: 'Standart Muddat (4-6 Hafta)' }, price: 0 },
    { id: 'enterprise', name: { en: 'Enterprise Deep Architecture (8+ Weeks)', uz: 'Katta Arxitektura (8+ Hafta)' }, price: 500 },
  ];

  const addons = [
    { id: 'design', name: { en: 'Apple-Grade Design System & Glassmorphism', uz: 'Apple Darajasidagi Dizayn Tizimi' }, price: 500 },
    { id: 'auth', name: { en: 'Role-Based Authentication & Security', uz: 'Rolga Asoslangan Autentifikatsiya' }, price: 400 },
    { id: 'ai', name: { en: 'AI & LLM Integration Workflows', uz: 'Sun’iy Intellekt (AI) Integratsiyasi' }, price: 750 },
    { id: 'devops', name: { en: 'Docker & AWS CI/CD Pipeline', uz: 'Docker va AWS CI/CD Avtomatizatsiyasi' }, price: 450 },
  ];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]
    );
  };

  // Calculate totals
  const typeObj = projectTypes.find((t) => t.id === selectedType);
  const speedObj = speeds.find((s) => s.id === selectedSpeed);
  const totalBase = (typeObj?.price || 0) + (speedObj?.price || 0);
  const totalAddons = selectedAddons.reduce((sum, id) => {
    const addon = addons.find((a) => a.id === id);
    return sum + (addon?.price || 0);
  }, 0);

  const totalPrice = totalBase + totalAddons;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="glass-panel p-8 sm:p-10 rounded-3xl border border-cyan-500/30 relative overflow-hidden shadow-2xl shadow-cyan-950/30 mb-16"
    >
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-cyan-600/20 text-cyan-300 border border-cyan-500/30 flex items-center justify-center">
          <Calculator className="w-5 h-5" />
        </div>
        <div>
          <h3 className="font-space font-bold text-xl text-white">
            {lang === 'uz' ? 'Loyiha Ko’lami va Hisob-Kitob Kalkulyatori' : 'Interactive Project Scope & Estimate Calculator'}
          </h3>
          <p className="text-xs text-slate-400 font-mono-code">
            {lang === 'uz' ? 'Loyihangiz xususiyatlarini tanlang va taxminiy smetani hisoblang' : 'Select project options to generate real-time architecture quote'}
          </p>
        </div>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-start">
        {/* Left Column Controls */}
        <div className="lg:col-span-8 space-y-6">
          {/* Step 1: Project Type */}
          <div>
            <label className="block text-xs font-mono-code text-cyan-400 uppercase mb-3 font-bold">
              1. {lang === 'uz' ? 'Loyiha Turini Tanlang' : 'Select Primary Project Type'}
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {projectTypes.map((type) => {
                const IconComponent = type.icon;
                const isSelected = selectedType === type.id;
                return (
                  <button
                    key={type.id}
                    onClick={() => setSelectedType(type.id)}
                    className={`p-4 rounded-2xl border text-left flex items-start gap-3 transition-all ${
                      isSelected
                        ? 'bg-purple-950/60 border-purple-500 text-white shadow-lg shadow-purple-600/20'
                        : 'bg-slate-900/60 border-white/10 text-slate-300 hover:border-white/20'
                    }`}
                  >
                    <IconComponent className="w-5 h-5 text-cyan-400 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-xs font-space font-bold">{type.name[lang]}</div>
                      <div className="text-[11px] font-mono-code text-slate-400 mt-1">${type.price} base</div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 2: Timeline Speed */}
          <div>
            <label className="block text-xs font-mono-code text-cyan-400 uppercase mb-3 font-bold">
              2. {lang === 'uz' ? 'Ishlab Chiqish Sur’ati va Muddat' : 'Development Speed & Timeline'}
            </label>
            <div className="grid sm:grid-cols-3 gap-3">
              {speeds.map((speed) => {
                const isSelected = selectedSpeed === speed.id;
                return (
                  <button
                    key={speed.id}
                    onClick={() => setSelectedSpeed(speed.id)}
                    className={`p-3 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'bg-cyan-950/60 border-cyan-500 text-cyan-300 font-bold'
                        : 'bg-slate-900/60 border-white/10 text-slate-400'
                    }`}
                  >
                    <div className="text-xs font-space">{speed.name[lang]}</div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Step 3: Addon Modules */}
          <div>
            <label className="block text-xs font-mono-code text-cyan-400 uppercase mb-3 font-bold">
              3. {lang === 'uz' ? 'Qo’shimcha Modullar va Integratsiyalar' : 'Select Add-on Architecture Modules'}
            </label>
            <div className="grid sm:grid-cols-2 gap-3">
              {addons.map((addon) => {
                const isSelected = selectedAddons.includes(addon.id);
                return (
                  <button
                    key={addon.id}
                    onClick={() => toggleAddon(addon.id)}
                    className={`p-3.5 rounded-xl border text-left flex items-center justify-between transition-all ${
                      isSelected
                        ? 'bg-purple-950/40 border-purple-500/60 text-white'
                        : 'bg-slate-900/60 border-white/10 text-slate-400'
                    }`}
                  >
                    <div className="text-xs font-space flex items-center gap-2">
                      <div className={`w-4 h-4 rounded flex items-center justify-center border ${
                        isSelected ? 'bg-purple-600 border-purple-400 text-white' : 'border-slate-600'
                      }`}>
                        {isSelected && <Check className="w-3 h-3" />}
                      </div>
                      {addon.name[lang]}
                    </div>
                    <span className="text-[11px] font-mono-code text-cyan-400">+${addon.price}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Column Summary Quote Box */}
        <div className="lg:col-span-4 glass-card p-6 rounded-2xl border border-purple-500/40 text-center space-y-6">
          <span className="text-[10px] uppercase tracking-widest font-mono-code text-purple-400 font-bold">
            ESTIMATE SUMMARY
          </span>

          <div>
            <div className="text-3xl sm:text-4xl font-black font-space text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-blue-400 to-cyan-300">
              ${totalPrice.toLocaleString()}
            </div>
            <div className="text-xs text-slate-400 font-mono-code mt-1">
              {lang === 'uz' ? 'Taxminiy Smeta Summasi' : 'Estimated Scope Investment'}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900/80 border border-white/5 text-left text-xs font-mono-code text-slate-300 space-y-1">
            <div>✓ {typeObj?.name[lang]}</div>
            <div>✓ {speedObj?.name[lang]}</div>
            <div>✓ {selectedAddons.length} {lang === 'uz' ? 'Modullar Tanlandi' : 'Addons Selected'}</div>
          </div>

          <MagneticButton className="w-full">
            <a
              href="#contact"
              className="w-full py-3.5 rounded-xl bg-gradient-to-r from-purple-600 via-blue-600 to-cyan-500 text-white font-space font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-purple-600/30 hover:scale-105 transition-all"
            >
              <Rocket className="w-4 h-4" /> {lang === 'uz' ? 'Ushbu Loyihani Muhokama Qilish' : 'Initiate Project Discussion'}
            </a>
          </MagneticButton>
        </div>
      </div>
    </motion.div>
  );
}
