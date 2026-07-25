'use client';

import { motion } from 'framer-motion';
import { Activity, Code, Server, Coffee } from 'lucide-react';

interface StatisticsProps {
  onPlayHover: () => void;
}

export default function Statistics({ onPlayHover }: StatisticsProps) {
  const stats = [
    { icon: Code, label: 'Lines of Code Written', value: '750,000+', color: '#7C3AED' },
    { icon: Server, label: 'Production Deploys', value: '1,420+', color: '#3B82F6' },
    { icon: Activity, label: 'Code Reviews Conducted', value: '890+', color: '#22D3EE' },
    { icon: Coffee, label: 'Cups of Artisan Coffee', value: '3,800+', color: '#F59E0B' },
  ];

  return (
    <section id="statistics" className="relative py-20 bg-[#050816] overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((item, idx) => {
            const Icon = item.icon;
            return (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onMouseEnter={onPlayHover}
                className="glass-card p-6 sm:p-8 rounded-3xl border border-white/10 text-center group hover:border-purple-500/40 transition-all"
              >
                <div
                  className="w-12 h-12 rounded-2xl mx-auto mb-4 flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform"
                  style={{ backgroundColor: `${item.color}25`, border: `1px solid ${item.color}40` }}
                >
                  <Icon className="w-6 h-6" style={{ color: item.color }} />
                </div>
                <div className="text-3xl sm:text-4xl font-black font-space text-white mb-2">
                  {item.value}
                </div>
                <div className="text-xs text-slate-400 font-mono-code uppercase tracking-wider">
                  {item.label}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
