'use client';

import React, { useState } from 'react';
import { Layers } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { TECH_STACK, TechStackItem } from '@/data/inzovateData';
import { FadeUp } from '@/components/ui/FadeUp';
import TextReveal from '@/components/ui/TextReveal';

type CategoryFilter = 'All' | 'Frontend' | 'Backend' | 'AI & Data' | 'Cloud & Mobile';

export default function InzovateTechStackSection() {
  const [activeCategory, setActiveCategory] = useState<CategoryFilter>('All');
  const categories: CategoryFilter[] = ['All', 'Frontend', 'Backend', 'AI & Data', 'Cloud & Mobile'];

  const filteredTech = activeCategory === 'All'
    ? TECH_STACK
    : TECH_STACK.filter((item) => item.category === activeCategory);

  return (
    <section id="tech-stack" className="relative py-28 bg-slate-50 text-slate-900 overflow-hidden border-t border-slate-200">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      {/* Animated backdrop glow */}
      <motion.div
        className="absolute left-1/2 bottom-0 -translate-x-1/2 w-[600px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.07) 0%, transparent 70%)', filter: 'blur(60px)' }}
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-14">
          <FadeUp direction="down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-300 text-slate-800 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Layers className="w-3.5 h-3.5 text-violet-500" />
              <span>Robust &amp; Scalable Stack</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
              <TextReveal delay={0.15} stagger={0.045} as="span">
                Built with Modern, Battle-Tested Technologies
              </TextReveal>
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-slate-600 text-base sm:text-lg">
              We architect high-concurrency systems using industry-standard tools, frameworks, and cloud infrastructure.
            </p>
          </FadeUp>
        </div>

        {/* Filter Tabs */}
        <FadeUp delay={0.25}>
          <div className="flex flex-wrap items-center justify-center gap-2 mb-14">
            {categories.map((cat) => (
              <motion.button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                whileTap={{ scale: 0.95 }}
                className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors duration-200 cursor-pointer overflow-hidden ${
                  activeCategory === cat
                    ? 'bg-slate-950 text-white shadow-md'
                    : 'bg-white border border-slate-200 text-slate-600 hover:text-slate-950 hover:border-slate-400'
                }`}
              >
                {activeCategory === cat && (
                  <motion.div
                    layoutId="activeTabBg"
                    className="absolute inset-0 bg-slate-950 rounded-xl"
                    transition={{ type: 'spring', stiffness: 300, damping: 28 }}
                  />
                )}
                <span className="relative z-10">{cat}</span>
              </motion.button>
            ))}
          </div>
        </FadeUp>

        {/* Tech Grid with AnimatePresence for filter transitions */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={activeCategory}
            className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            {filteredTech.map((tech: TechStackItem, i: number) => {
              const IconComponent = tech.icon;
              return (
                <motion.div
                  key={tech.name}
                  layout
                  initial={{ opacity: 0, scale: 0.85, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.85, y: -10 }}
                  transition={{ duration: 0.35, delay: i * 0.04, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -5, scale: 1.04 }}
                  className="group relative bg-white border border-slate-200 hover:border-violet-300 rounded-xl p-4 transition-colors duration-200 hover:shadow-lg hover:shadow-violet-500/10 flex flex-col items-center justify-center text-center gap-2.5 cursor-default"
                >
                  <motion.div
                    className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-violet-600 group-hover:text-white transition-colors duration-200"
                    whileHover={{ rotate: [0, -10, 10, 0], transition: { duration: 0.35 } }}
                  >
                    <IconComponent className="w-5 h-5" />
                  </motion.div>
                  <span className="text-xs font-bold text-slate-800 tracking-tight group-hover:text-violet-900 transition-colors">
                    {tech.name}
                  </span>
                  <span className="text-[10px] text-slate-400 font-medium uppercase">
                    {tech.category}
                  </span>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
}
