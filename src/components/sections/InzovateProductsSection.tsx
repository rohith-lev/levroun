'use client';

import React from 'react';
import { ArrowRight, CheckCircle2, Package } from 'lucide-react';
import { motion } from 'framer-motion';
import { INZOVATE_PRODUCTS } from '@/data/inzovateData';
import { useDemoModal } from '@/context/DemoModalContext';
import { FadeUp } from '@/components/ui/FadeUp';
import TextReveal from '@/components/ui/TextReveal';

export default function InzovateProductsSection() {
  const { openDemoModal } = useDemoModal();

  return (
    <section id="products" className="relative py-28 bg-white text-slate-900 overflow-hidden border-y border-slate-200">
      {/* Background architectural grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      {/* Parallax depth orbs */}
      <motion.div
        className="absolute -bottom-24 right-0 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(14,165,233,0.06) 0%, transparent 70%)', filter: 'blur(60px)' }}
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 7, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -top-20 left-0 w-[380px] h-[380px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(168,85,247,0.06) 0%, transparent 70%)', filter: 'blur(50px)' }}
        animate={{ y: [0, 15, 0] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut', delay: 1.5 }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-20">
          <FadeUp direction="down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold uppercase tracking-wider shadow-sm">
              <Package className="w-3.5 h-3.5 text-sky-500" />
              <span>Ready-to-Deploy Software Products</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
              <TextReveal delay={0.1} stagger={0.035} as="span">
                The LEVROUN Product Suite for High-Growth Companies
              </TextReveal>
            </h2>
          </FadeUp>

          <FadeUp delay={0.15}>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
              From our flagship SmartOps AI to billing, CRM, and ERP — streamline every corner of your operations with purpose-built enterprise software.
            </p>
          </FadeUp>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {INZOVATE_PRODUCTS.map((prod, i) => {
            const IconComp = prod.icon;
            return (
              <motion.div
                key={prod.title}
                initial={{ opacity: 0, y: 25, scale: 0.98 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, amount: 0.05 }}
                transition={{ duration: 0.45, delay: i * 0.08, ease: [0.25, 0.1, 0.25, 1] }}
                whileHover={{ y: -6 }}
                className="group relative bg-white border border-slate-200 hover:border-sky-300 rounded-2xl p-8 transition-colors duration-300 hover:shadow-2xl hover:shadow-sky-500/8 flex flex-col justify-between h-full overflow-hidden cursor-pointer"
              >
                {/* Top hover glow layer */}
                <div className="absolute inset-0 bg-gradient-to-br from-sky-50/0 via-sky-50/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />

                {/* Animated corner accent */}
                <motion.div
                  className="absolute top-0 right-0 w-24 h-24 rounded-bl-3xl rounded-tr-2xl opacity-0 group-hover:opacity-100"
                  style={{ background: 'linear-gradient(135deg, rgba(14,165,233,0.12) 0%, transparent 70%)' }}
                  transition={{ duration: 0.4 }}
                />

                <div>
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between mb-6">
                    <motion.div
                      className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 flex items-center justify-center text-slate-900 group-hover:bg-sky-600 group-hover:text-white group-hover:border-sky-600 transition-all duration-300"
                      whileHover={{ scale: 1.1, rotate: 5 }}
                    >
                      <IconComp className="w-6 h-6" />
                    </motion.div>
                    <motion.span
                      className="px-3 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-800 text-xs font-bold tracking-wide group-hover:bg-sky-100 group-hover:border-sky-200 group-hover:text-sky-800 transition-all duration-300"
                    >
                      Enterprise Suite
                    </motion.span>
                  </div>

                  <h3 className="text-2xl font-bold text-slate-950 mb-1 group-hover:text-sky-900 transition-colors">
                    {prod.title}
                  </h3>
                  <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-4">
                    {prod.subtitle}
                  </p>

                  <p className="text-slate-600 text-sm leading-relaxed mb-6">
                    {prod.description}
                  </p>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8 pt-4 border-t border-slate-100">
                    {prod.points.map((point: string, pIdx: number) => (
                      <motion.div
                        key={pIdx}
                        className="flex items-center gap-2 text-xs text-slate-700 font-medium"
                        initial={{ opacity: 0, x: -8 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: pIdx * 0.07 + 0.2, duration: 0.4 }}
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                        <span>{point}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="flex items-center gap-3 pt-6 border-t border-slate-100">
                  <button
                    onClick={() => openDemoModal()}
                    className="flex-1 py-3 rounded-xl bg-slate-950 hover:bg-sky-600 hover:border-sky-600 text-white font-bold text-xs transition-all duration-200 flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Request Product Demo</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
