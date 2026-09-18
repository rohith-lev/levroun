'use client';

import React from 'react';
import { Layers, ArrowRight, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { INZOVATE_SERVICES, ServiceItem } from '@/data/inzovateData';
import { useDemoModal } from '@/context/DemoModalContext';
import { FadeUp } from '@/components/ui/FadeUp';
import TextReveal from '@/components/ui/TextReveal';

const EASE = [0.22, 1, 0.36, 1] as const;

const cardVariants = {
  hidden: { opacity: 0, y: 25, scale: 0.98 },
  visible: (i: number) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.45,
      delay: i * 0.06,
      ease: EASE,
    },
  }),
};

export default function InzovateServicesSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section id="services" className="relative py-28 bg-slate-50 text-slate-900 overflow-hidden border-t border-slate-200">
      {/* Precision grid pattern */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      {/* Animated gradient orb background */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse at center, rgba(99,102,241,0.06) 0%, transparent 70%)', filter: 'blur(40px)' }}
        animate={{ scale: [1, 1.06, 1], opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <FadeUp direction="down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-300 text-slate-800 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Layers className="w-3.5 h-3.5 text-indigo-500" />
              <span>Core Engineering Capabilities</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
              <TextReveal delay={0.15} stagger={0.035} as="span">
                Engineering Excellence for Modern Enterprises
              </TextReveal>
            </h2>
          </FadeUp>

          <FadeUp delay={0.15}>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              From intuitive UI/UX and custom web architectures to enterprise automation and cloud DevOps, we build software engineered for mission-critical scale.
            </p>
          </FadeUp>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {INZOVATE_SERVICES.map((service: ServiceItem, i: number) => {
            const IconComponent = service.icon;
            return (
              <motion.div
                key={service.id}
                custom={i}
                variants={cardVariants}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.05 }}
                whileHover={{ y: -6, transition: { duration: 0.25, ease: 'easeOut' } }}
                className="group relative h-full bg-white border border-slate-200 hover:border-indigo-300 rounded-2xl p-6 sm:p-8 transition-colors duration-300 hover:shadow-2xl hover:shadow-indigo-500/8 flex flex-col justify-between overflow-hidden cursor-pointer"
              >
                {/* Shine sweep on hover */}
                <motion.div
                  className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 via-indigo-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"
                />

                {/* Animated border glow on hover */}
                <motion.div
                  className="absolute inset-0 rounded-2xl border-2 border-indigo-400/0 group-hover:border-indigo-400/20 transition-all duration-500 pointer-events-none"
                />

                <div>
                  <motion.div
                    className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 mb-6 flex items-center justify-center text-slate-900 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-300"
                    whileHover={{ rotate: [0, -8, 8, 0], transition: { duration: 0.4 } }}
                  >
                    <IconComponent className="w-6 h-6" />
                  </motion.div>

                  <h3 className="text-xl font-bold text-slate-950 mb-3 group-hover:text-indigo-900 transition-colors">
                    {service.title}
                  </h3>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {service.shortDesc}
                  </p>

                  <div className="space-y-2 mb-8 border-t border-slate-100 pt-4">
                    {service.features.map((feature, fIdx) => (
                      <motion.div
                        key={fIdx}
                        className="flex items-center gap-2 text-xs text-slate-700 font-medium"
                        initial={{ opacity: 0, x: -10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: fIdx * 0.06, duration: 0.4 }}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-indigo-500 shrink-0" />
                        <span>{feature}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <button
                  onClick={() => openDemoModal()}
                  className="w-full py-3 rounded-xl bg-slate-50 hover:bg-indigo-600 hover:text-white text-slate-900 border border-slate-200 hover:border-indigo-600 text-xs font-bold transition-all duration-200 flex items-center justify-center gap-2 group/btn"
                >
                  <span>Request Consultation</span>
                  <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                </button>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
