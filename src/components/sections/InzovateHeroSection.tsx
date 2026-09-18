'use client';

import React, { useRef } from 'react';
import { ShieldCheck, Zap, ArrowRight } from 'lucide-react';
import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useDemoModal } from '@/context/DemoModalContext';
import { AnimatedCounterCard } from '@/components/ui/AnimatedCounterCard';
import { TechMarquee } from '@/components/ui/TechMarquee';
import TextReveal from '@/components/ui/TextReveal';
import Magnetic from '@/components/ui/Magnetic';

const FLOATING_ORBS = [
  { size: 420, top: '-8%', left: '-12%', color: 'rgba(99,102,241,0.06)', blur: 80, delay: 0 },
  { size: 360, top: '40%', right: '-10%', color: 'rgba(14,165,233,0.07)', blur: 80, delay: 2 },
  { size: 300, bottom: '10%', left: '30%', color: 'rgba(168,85,247,0.05)', blur: 70, delay: 4 },
];

function FloatingOrb({ size, color, blur, delay, ...pos }: typeof FLOATING_ORBS[0]) {
  return (
    <motion.div
      className="absolute rounded-full pointer-events-none"
      style={{
        width: size,
        height: size,
        background: color,
        filter: `blur(${blur}px)`,
        ...pos,
      }}
      animate={{
        y: ['0%', '-3%', '0%'],
        x: ['0%', '2%', '0%'],
        scale: [1, 1.05, 1],
      }}
      transition={{
        duration: 8,
        delay,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    />
  );
}

// Animated grid lines that pulse
function GridPulse() {
  return (
    <div className="absolute inset-0 pointer-events-none overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0000000a_1px,transparent_1px),linear-gradient(to_bottom,#0000000a_1px,transparent_1px)] bg-[size:48px_48px]" />
      {/* Horizontal scan line */}
      <motion.div
        className="absolute left-0 right-0 h-px bg-gradient-to-r from-transparent via-indigo-400/40 to-transparent"
        animate={{ top: ['-2%', '104%'] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'linear', repeatDelay: 3 }}
      />
    </div>
  );
}

const EASE = [0.22, 1, 0.36, 1] as const;

// Staggered badge pill animation
const badgeVariants = {
  hidden: { opacity: 0, scale: 0.85, y: -16 },
  visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
};

// CTAs stagger container
const ctaContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.25 } },
};
const ctaItem = {
  hidden: { opacity: 0, y: 15 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE } },
};

export default function InzovateHeroSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section
      className="relative min-h-[92vh] pt-32 pb-20 flex flex-col justify-center items-center overflow-hidden bg-white text-slate-900 border-b border-slate-200"
    >
      <GridPulse />

      {/* Floating ambient orbs */}
      {FLOATING_ORBS.map((orb, i) => <FloatingOrb key={i} {...orb} />)}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full text-center">
        {/* Live badge */}
        <motion.div
          variants={badgeVariants}
          initial="hidden"
          animate="visible"
          className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300/80 text-slate-800 text-xs sm:text-sm font-semibold mb-8 shadow-sm"
        >
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-500 opacity-60" />
            <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-600" />
          </span>
          <span className="font-mono text-[11px] tracking-widest uppercase">LEVROUN ENGINEERING LABS</span>
        </motion.div>

        {/* Headline with word-by-word reveal */}
        <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black tracking-tight text-slate-950 leading-[1.05] max-w-5xl mx-auto">
          <TextReveal delay={0.05} stagger={0.03} as="span">
            Building What&apos;s Next with
          </TextReveal>
          <br className="hidden sm:block" />
          {/* Accent name */}
          <motion.span
            className="relative inline-block text-slate-950 underline decoration-indigo-300 underline-offset-8"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25, ease: EASE }}
          >
            LEVROUN INDIA
          </motion.span>
        </h1>

        {/* Subtitle */}
        <motion.p
          className="mt-7 text-slate-600 text-base sm:text-xl max-w-3xl mx-auto font-normal leading-relaxed"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2, ease: EASE }}
        >
          Custom software architecture, AI systems, and scalable digital products engineered for high-growth enterprises and ambitious startups.
        </motion.p>

        {/* CTAs */}
        <motion.div
          variants={ctaContainer}
          initial="hidden"
          animate="visible"
          className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4 sm:gap-6"
        >
          <motion.div variants={ctaItem}>
            <Magnetic strength={0.25}>
              <button
                onClick={() => openDemoModal()}
                className="relative group px-8 py-4 rounded-xl bg-slate-950 hover:bg-slate-800 text-white font-bold text-base shadow-lg shadow-black/15 transition-all flex items-center justify-center gap-3 overflow-hidden cursor-pointer"
              >
                {/* Shimmer effect on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-r from-transparent via-white/10 to-transparent -translate-x-full"
                  whileHover={{ translateX: '200%' }}
                  transition={{ duration: 0.5 }}
                />
                Request Consultation
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
            </Magnetic>
          </motion.div>

          <motion.div variants={ctaItem}>
            <Magnetic strength={0.25}>
              <Link
                href="/services"
                className="px-8 py-4 rounded-xl bg-white border border-slate-300 hover:border-slate-900 text-slate-800 font-semibold text-base transition-all flex items-center justify-center gap-2 shadow-sm hover:shadow"
              >
                Explore Capabilities
              </Link>
            </Magnetic>
          </motion.div>
        </motion.div>

        {/* Trust badges */}
        <motion.div
          className="mt-14 flex flex-wrap items-center justify-center gap-6 sm:gap-10 text-slate-600 text-xs sm:text-sm font-medium"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.35, ease: 'easeOut' }}
        >
          <div className="flex items-center gap-2 hover:text-slate-900 transition-colors">
            <ShieldCheck className="w-4 h-4 text-indigo-500" /> Enterprise-Grade Security
          </div>
          <div className="flex items-center gap-2 hover:text-slate-900 transition-colors">
            <Zap className="w-4 h-4 text-amber-500" /> High-Performance Delivery
          </div>
          <div className="flex items-center gap-2 hover:text-slate-900 transition-colors">
            <span className="w-2 h-2 rounded-full bg-emerald-500 inline-block animate-pulse" /> 99.9% Uptime Architecture
          </div>
        </motion.div>

        {/* Metrics Grid with stagger */}
        <motion.div
          className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.08, delayChildren: 0.4 } },
          }}
        >
          {[
            { value: 94, label: 'Automation Coverage', suffix: '%' },
            { value: 12, label: 'Hours Saved / Week', suffix: 'h+' },
            { value: 50, label: 'App Integrations', suffix: '+' },
            { value: 24, label: 'Dedicated Tech Support', suffix: '/7' },
          ].map((metric, i) => (
            <motion.div
              key={i}
              variants={{
                hidden: { opacity: 0, y: 15, scale: 0.98 },
                visible: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.45, ease: EASE } },
              }}
            >
              <AnimatedCounterCard value={metric.value} label={metric.label} suffix={metric.suffix} />
            </motion.div>
          ))}
        </motion.div>
      </div>

      {/* Marquee */}
      <div className="w-full mt-16 pt-6 border-t border-slate-200">
        <TechMarquee />
      </div>
    </section>
  );
}
