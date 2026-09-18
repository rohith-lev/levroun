'use client';

import React from 'react';
import { Target, CheckCircle2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { VISION_CARDS, WHY_CHOOSE_INZOVATE } from '@/data/inzovateData';
import { FadeUp } from '@/components/ui/FadeUp';
import TextReveal from '@/components/ui/TextReveal';
import ParallaxLayer from '@/components/ui/ParallaxLayer';

export default function InzovateAboutSection() {
  return (
    <>
      <section id="about" className="relative py-28 bg-white text-slate-900 overflow-hidden border-t border-slate-200">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

        {/* Floating parallax orb */}
        <ParallaxLayer offset={30} className="absolute inset-0 pointer-events-none">
          <motion.div
            className="absolute top-1/4 right-0 w-[450px] h-[450px] rounded-full"
            style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.06) 0%, transparent 70%)', filter: 'blur(70px)' }}
            animate={{ scale: [1, 1.08, 1], opacity: [0.5, 0.9, 0.5] }}
            transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          />
          <motion.div
            className="absolute bottom-10 left-0 w-[350px] h-[350px] rounded-full"
            style={{ background: 'radial-gradient(ellipse, rgba(14,165,233,0.05) 0%, transparent 70%)', filter: 'blur(60px)' }}
            animate={{ scale: [1, 1.06, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
          />
        </ParallaxLayer>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-24">
          {/* Header */}
          <div className="text-center max-w-3xl mx-auto space-y-4">
            <FadeUp direction="down">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold uppercase tracking-wider">
                <Target className="w-3.5 h-3.5 text-indigo-500" />
                <span>Engineering Passion &amp; Purpose</span>
              </div>
            </FadeUp>

            <FadeUp delay={0.1}>
              <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
                <TextReveal delay={0.15} stagger={0.045} as="span">
                  About LEVROUN INDIA — Building What&apos;s Next.
                </TextReveal>
              </h2>
            </FadeUp>

            <FadeUp delay={0.2}>
              <p className="text-slate-600 text-base sm:text-lg">
                LEVROUN INDIA is a custom software and AI solutions company dedicated to architecting scalable digital products for startups and enterprises. From Erode, Tamil Nadu — reaching India and beyond.
              </p>
            </FadeUp>
          </div>

          {/* Vision Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {VISION_CARDS.map((vCard, idx) => {
              const IconComp = vCard.icon;
              return (
                <motion.div
                  key={vCard.title}
                  initial={{ opacity: 0, y: 50, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true, margin: '-50px' }}
                  transition={{ duration: 0.6, delay: idx * 0.12, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -6 }}
                  className="group relative bg-white border border-slate-200 hover:border-indigo-300 rounded-2xl p-8 transition-colors duration-300 hover:shadow-2xl hover:shadow-indigo-500/10 flex flex-col h-full overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-indigo-50/0 via-indigo-50/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />

                  <motion.div
                    className="w-12 h-12 rounded-xl bg-slate-100 border border-slate-200 mb-6 flex items-center justify-center text-slate-900 group-hover:bg-indigo-600 group-hover:text-white group-hover:border-indigo-600 transition-all duration-300"
                    whileHover={{ scale: 1.1, rotate: 8 }}
                  >
                    <IconComp className="w-6 h-6" />
                  </motion.div>
                  <h3 className="text-2xl font-bold text-slate-950 mb-3 group-hover:text-indigo-900 transition-colors">
                    {vCard.title}
                  </h3>
                  <p className="text-slate-600 text-sm leading-relaxed">{vCard.description}</p>
                </motion.div>
              );
            })}
          </div>

          {/* Why Choose Us */}
          <motion.div
            className="bg-slate-50 border border-slate-200 rounded-2xl p-8 sm:p-12 space-y-10"
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <h3 className="text-2xl sm:text-3xl font-extrabold text-slate-950">Why Startups &amp; Enterprises Choose LEVROUN INDIA</h3>
              <p className="text-slate-600 text-sm">
                We combine architectural discipline with a product-builder mindset to deliver reliable software solutions.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {WHY_CHOOSE_INZOVATE.map((item, idx) => {
                const ItemIcon = item.icon;
                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1, duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -4, scale: 1.02 }}
                    className="p-6 rounded-xl bg-white border border-slate-200 hover:border-indigo-200 transition-all duration-200 space-y-3 group hover:shadow-lg hover:shadow-indigo-500/8"
                  >
                    <motion.div
                      className="w-10 h-10 rounded-lg bg-slate-100 flex items-center justify-center text-slate-900 group-hover:bg-indigo-600 group-hover:text-white transition-colors duration-200"
                      whileHover={{ rotate: [0, -12, 12, 0], transition: { duration: 0.4 } }}
                    >
                      <ItemIcon className="w-5 h-5" />
                    </motion.div>
                    <h4 className="text-base font-bold text-slate-950 group-hover:text-indigo-900 transition-colors">{item.title}</h4>
                    <p className="text-slate-600 text-xs leading-relaxed">{item.description}</p>
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
