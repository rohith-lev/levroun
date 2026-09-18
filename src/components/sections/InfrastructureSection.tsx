'use client';

import React, { useState } from 'react';
import { Building2, ShieldCheck, Wifi, Sparkles, MapPin } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeUp } from '@/components/ui/FadeUp';
import TextReveal from '@/components/ui/TextReveal';

interface InfraItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  stats: string;
}

const INFRA_GALLERY: InfraItem[] = [
  {
    id: 'workspace',
    title: 'Collaborative Engineering Floor',
    category: 'Workstation Hub',
    image: '/image/Infra/workspace.webp',
    description: 'High-density ergonomic engineering pods designed for focused deep-work, agile sprints, and pair-programming.',
    stats: 'Dedicated Dev Stations',
  },
  {
    id: 'reception',
    title: 'Executive Welcome & Client Suite',
    category: 'Corporate Front',
    image: '/image/Infra/reception.webp',
    description: 'Professional reception area for client briefings, executive consultations, and enterprise onboarding.',
    stats: 'Client Experience Hub',
  },
  {
    id: 'common-1',
    title: 'Ideation & Breakout Lounge',
    category: 'Creative Hub',
    image: '/image/Infra/common-area-1.webp',
    description: 'Open brainstorming zones equipped for product roadmapping, creative sprint reviews, and technical workshops.',
    stats: 'Agile Strategy Lounge',
  },
  {
    id: 'common-2',
    title: 'Team Collaboration Arena',
    category: 'Sprint Space',
    image: '/image/Infra/common-area-2.webp',
    description: 'Dynamic team spaces optimized for cross-functional meetings, sprint demos, and sync sessions.',
    stats: 'Sprint & Demo Zone',
  },
  {
    id: 'hallway',
    title: 'Architectural Transit & Gallery',
    category: 'Connectivity',
    image: '/image/Infra/hallway.webp',
    description: 'Spacious transit corridors connecting testing labs, private strategy meeting rooms, and core development wings.',
    stats: 'Acoustic Insulated Corridor',
  },
];

export default function InfrastructureSection() {
  const [selectedId, setSelectedId] = useState(INFRA_GALLERY[0].id);
  const activeItem = INFRA_GALLERY.find((item) => item.id === selectedId) || INFRA_GALLERY[0];

  return (
    <section id="infrastructure" className="relative py-28 bg-white text-slate-900 overflow-hidden border-t border-slate-200">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      {/* Ambient background glow */}
      <motion.div
        className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] rounded-full pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(99,102,241,0.05) 0%, transparent 70%)', filter: 'blur(70px)' }}
        animate={{ scale: [1, 1.08, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <FadeUp direction="down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold uppercase tracking-wider">
              <Building2 className="w-3.5 h-3.5 text-slate-900" />
              <span>Physical Delivery Infrastructure</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-900">
              <TextReveal delay={0.15} stagger={0.045} as="span">
                Engineered For Scale
              </TextReveal>
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-slate-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed">
              Our state-of-the-art software development center in Erode, Tamil Nadu is engineered for high-concurrency software delivery, confidentiality, and uninterrupted operations.
            </p>
          </FadeUp>

          <FadeUp delay={0.25}>
            <div className="pt-2 flex flex-wrap items-center justify-center gap-6 text-xs font-semibold text-slate-600">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-slate-900" /> Erode, Tamil Nadu, India
              </span>
              <span className="flex items-center gap-1.5">
                <Wifi className="w-3.5 h-3.5 text-slate-900" /> Redundant Gigabit Backbone
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-slate-900" /> ISO-Grade Physical Security
              </span>
            </div>
          </FadeUp>
        </div>

        {/* Interactive Feature Hero Image + Thumbnail Selector */}
        <FadeUp delay={0.1}>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            {/* Main Stage Image Display */}
            <div className="lg:col-span-8 relative aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden bg-slate-950 border border-slate-200 shadow-xl group">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeItem.id}
                  initial={{ opacity: 0, scale: 1.04 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={activeItem.image}
                    alt={activeItem.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-transparent pointer-events-none" />

                  <div className="absolute bottom-6 left-6 right-6 text-white space-y-2 pointer-events-none">
                    <span className="inline-block px-3 py-1 rounded-md bg-white/20 backdrop-blur-md text-xs font-semibold uppercase tracking-wider text-white">
                      {activeItem.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold tracking-tight text-white">
                      {activeItem.title}
                    </h3>
                    <p className="text-slate-300 text-xs sm:text-sm max-w-xl leading-relaxed">
                      {activeItem.description}
                    </p>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Selector Sidebar */}
            <div className="lg:col-span-4 flex flex-col justify-between gap-3">
              {INFRA_GALLERY.map((item) => {
                const isSelected = item.id === selectedId;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => setSelectedId(item.id)}
                    whileHover={{ x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    className={`text-left p-3.5 rounded-2xl border transition-all duration-200 flex items-center gap-3.5 group cursor-pointer ${
                      isSelected
                        ? 'bg-slate-900 text-white border-slate-900 shadow-lg'
                        : 'bg-white text-slate-700 border-slate-200 hover:border-slate-400 hover:bg-slate-50'
                    }`}
                  >
                    <div className="relative w-16 h-12 rounded-xl overflow-hidden bg-slate-100 shrink-0 border border-black/10">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center justify-between">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${isSelected ? 'text-slate-400' : 'text-slate-500'}`}>
                          {item.category}
                        </span>
                        {isSelected && <Sparkles className="w-3 h-3 text-white shrink-0" />}
                      </div>
                      <h4 className={`text-xs sm:text-sm font-bold truncate mt-0.5 ${isSelected ? 'text-white' : 'text-slate-900'}`}>
                        {item.title}
                      </h4>
                    </div>
                  </motion.button>
                );
              })}
            </div>
          </div>
        </FadeUp>
      </div>
    </section>
  );
}
