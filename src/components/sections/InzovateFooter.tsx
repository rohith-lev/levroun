'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  MapPin, Mail, Phone, Building2,
  ShieldCheck, ArrowRight,
  Clock, ArrowUpRight
} from 'lucide-react';
import { useDemoModal } from '@/context/DemoModalContext';

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

const InstagramIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"></rect>
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"></path>
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"></line>
  </svg>
);

const servicePills = [
  'Custom Full-Stack Web Architecture',
  'AI & Enterprise Automation Systems',
  'Cloud Architecture & Managed DevOps',
  'Mobile App Engineering (iOS & Android)',
  'Enterprise SaaS & ERP Engineering',
  'UI/UX Design Systems & Prototyping',
  'Cybersecurity & Infrastructure Auditing',
];

const productSuite = [
  { name: 'SmartOps AI', tag: 'AI Ops', desc: 'Autonomous business operations engine', href: '/products' },
  { name: 'LevERP', tag: 'ERP', desc: 'Next-gen enterprise resource planning', href: '/products' },
  { name: 'LevCRM', tag: 'CRM', desc: 'Lead pipeline and sales automation', href: '/products' },
  { name: 'LevPay', tag: 'Billing', desc: 'GST-compliant enterprise invoicing suite', href: '/products' },
];

const navigationLinks = [
  { name: 'Home', href: '/' },
  { name: 'Capabilities', href: '/services' },
  { name: 'Products', href: '/products' },
  { name: 'About LEVROUN', href: '/about' },
  { name: 'Infrastructure', href: '/#infrastructure' },
  { name: 'Testimonials', href: '/#testimonials' },
  { name: 'Contact Us', href: '/#contact' },
];

export default function InzovateFooter() {
  const { openDemoModal } = useDemoModal();
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toUTCString().replace('GMT', 'UTC'));
    };
    updateTime();
    const timer = setInterval(updateTime, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <footer className="relative bg-[#070A10] text-slate-300 font-sans border-t border-slate-800 overflow-hidden">
      {/* Precision architectural grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:56px_56px] pointer-events-none" />

      {/* ─── 1. TOP EXECUTIVE STATEMENT STRIP ─── */}
      <div className="relative pt-16 pb-12 border-b border-slate-800/80 z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
            <div className="space-y-3 max-w-2xl">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono tracking-widest uppercase">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                ENTERPRISE TECHNOLOGY PLATFORM
              </div>
              <h2 className="text-4xl sm:text-6xl font-black font-mono tracking-tight text-white uppercase">
                LEVROUN INDIA
              </h2>
              <p className="text-slate-400 text-sm sm:text-base leading-relaxed">
                Building What's Next. — Engineering custom enterprise software, production AI models, and scalable digital products from Erode, Tamil Nadu for clients nationwide and globally.
              </p>
            </div>

            {/* Quick Action Card */}
            <div className="w-full lg:w-auto p-6 rounded-2xl bg-[#0D121C] border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center gap-5 shrink-0">
              <div>
                <div className="text-xs font-mono font-bold uppercase tracking-wider text-white">
                  Have a Project in Mind?
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  Direct briefing with our technical leadership.
                </div>
              </div>
              <button
                onClick={() => openDemoModal()}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all flex items-center justify-center gap-2 shrink-0 cursor-pointer shadow-md"
              >
                <span>Initiate Project</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ─── 2. ARCHITECTURAL BENTO MATRIX ─── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">

          {/* ── Card 1: Headquarters & Operations (Span 5) ── */}
          <div className="md:col-span-5 p-6 rounded-2xl bg-[#0D121C] border border-slate-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center gap-3 pb-3 border-b border-slate-800">
                <div className="w-9 h-9 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center p-1 shrink-0">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/image/levroun-logo.png" alt="Levroun" className="w-full h-full object-contain" />
                </div>
                <div>
                  <div className="text-sm font-bold text-white font-mono">LEVROUN HEADQUARTERS</div>
                  <div className="text-xs text-slate-400 font-mono">Erode, Tamil Nadu, India</div>
                </div>
              </div>

              {/* Physical Facility Details */}
              <div className="p-3.5 rounded-xl bg-black/40 border border-slate-800 text-xs space-y-1">
                <div className="flex items-center gap-2 text-white font-bold">
                  <MapPin className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Development Hub &amp; Executive Suite</span>
                </div>
                <p className="text-slate-400 pl-5 leading-relaxed">
                  Erode Technology Corridor, Tamil Nadu, India.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-black/40 border border-slate-800 text-xs space-y-1">
                <div className="flex items-center gap-2 text-white font-bold">
                  <Building2 className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>Alliances &amp; Infrastructure</span>
                </div>
                <p className="text-slate-400 pl-5">
                  AWS Cloud Architecture &amp; Zoho Enterprise Partner Integrations.
                </p>
              </div>
            </div>

            {/* Direct Communications */}
            <div className="space-y-3 pt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-mono">
                <a
                  href="tel:+918939806110"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-black/40 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
                >
                  <Phone className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>+91 8939806110, +91 9344709730</span>
                </a>
                  <a
                  href="mailto:support@levroun.com"
                  className="flex items-center gap-2 p-2.5 rounded-xl bg-black/40 border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 transition-colors"
                >
                  <Mail className="w-3.5 h-3.5 text-slate-400 shrink-0" />
                  <span>support@levroun.com</span>
                </a>
              </div>

              <div className="flex items-center justify-between pt-1">
                <span className="text-xs font-mono text-slate-500">Corporate Identity</span>
                <div className="flex items-center gap-2">
                  <a
                    href="https://in.linkedin.com/company/levroun-india"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-black/40 border border-slate-800 hover:border-slate-500 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    aria-label="LinkedIn"
                  >
                    <LinkedinIcon />
                  </a>
                  <a
                    href="https://www.instagram.com/levroun.india/"
                    target="_blank"
                    rel="noreferrer"
                    className="w-8 h-8 rounded-lg bg-black/40 border border-slate-800 hover:border-slate-500 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                    aria-label="Instagram"
                  >
                    <InstagramIcon />
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* ── Card 2: Proprietary Products Suite (Span 7) ── */}
          <div className="md:col-span-7 p-6 rounded-2xl bg-[#0D121C] border border-slate-800 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <div className="text-xs font-mono font-bold text-white uppercase tracking-widest flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-white shrink-0" /> PROPRIETARY SOFTWARE SUITE
                </div>
                <span className="text-xs font-mono text-slate-500">4 PLATFORMS</span>
              </div>

              {/* 4 Product Tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {productSuite.map((p) => (
                  <Link
                    key={p.name}
                    href={p.href}
                    className="group p-4 rounded-xl bg-black/40 border border-slate-800 hover:border-slate-500 transition-all duration-200"
                  >
                    <div className="flex items-center justify-between mb-1.5">
                      <span className="text-sm font-bold text-white font-mono group-hover:underline">
                        {p.name}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-white/10 text-slate-300 text-[10px] font-mono font-semibold">
                        {p.tag}
                      </span>
                    </div>
                    <p className="text-slate-400 text-xs leading-relaxed">{p.desc}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Quick Consultation Callout */}
            <div className="p-4 rounded-xl bg-black/40 border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <span className="text-xs text-slate-400">
                Need a custom enterprise architecture built from scratch?
              </span>
              <button
                onClick={() => openDemoModal()}
                className="text-xs font-bold text-white hover:underline flex items-center gap-1 shrink-0"
              >
                <span>Talk to an Architect</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          {/* ── Card 3: Core Engineering Capabilities (Span 8) ── */}
          <div className="md:col-span-8 p-6 rounded-2xl bg-[#0D121C] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="text-xs font-mono font-bold text-white uppercase tracking-widest">
                CORE DISCIPLINES &amp; ARCHITECTURES
              </div>
              <span className="text-xs font-mono text-slate-500">SERVICES</span>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              {servicePills.map((s) => (
                <Link
                  key={s}
                  href="/services"
                  className="px-3 py-1.5 rounded-lg bg-black/40 border border-slate-800 hover:border-slate-500 text-slate-400 hover:text-white text-xs font-mono transition-colors"
                >
                  {s}
                </Link>
              ))}
            </div>
          </div>

          {/* ── Card 4: Navigation Index (Span 4) ── */}
          <div className="md:col-span-4 p-6 rounded-2xl bg-[#0D121C] border border-slate-800 space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-800">
              <div className="text-xs font-mono font-bold text-white uppercase tracking-widest">
                SITE INDEX
              </div>
              <span className="text-xs font-mono text-slate-500">QUICK ACCESS</span>
            </div>

            <div className="grid grid-cols-2 gap-2 pt-1">
              {navigationLinks.map((n) => (
                <Link
                  key={n.name}
                  href={n.href}
                  className="p-2 rounded-lg bg-black/40 border border-slate-800 hover:border-slate-500 text-slate-400 hover:text-white text-xs font-mono transition-colors truncate"
                >
                  {n.name}
                </Link>
              ))}
            </div>
          </div>

        </div>
      </div>

      {/* ─── 3. BOTTOM AUDIT & COPYRIGHT STRIP ─── */}
      <div className="border-t border-slate-800 bg-[#05070D] py-6 relative z-10 text-xs font-mono text-slate-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          {/* Status & Clock */}
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-[11px]">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
              <span>SYSTEMS VERIFIED</span>
            </div>
            {currentTime && (
              <div className="flex items-center gap-1.5 text-slate-400 text-[11px]">
                <Clock className="w-3.5 h-3.5 text-slate-500 shrink-0" />
                <span>{currentTime}</span>
              </div>
            )}
          </div>

          {/* Copyright */}
          <div className="text-slate-400 text-[11px]">
            © {new Date().getFullYear()} LEVROUN INDIA · All Rights Reserved.
          </div>

          {/* Direct Contact */}
          <div className="flex items-center gap-4 text-[11px]">
            <span>Erode, Tamil Nadu, India</span>
            <span className="text-slate-700">|</span>
            <a href="mailto:support@levroun.com" className="text-slate-400 hover:text-white transition-colors">
              support@levroun.com
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
