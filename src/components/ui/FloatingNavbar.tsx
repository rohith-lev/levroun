'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Menu, X, ArrowRight,
  Home, Layers, Cpu, Info,
  ShieldCheck, Globe, Building2, PhoneCall
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useDemoModal } from '@/context/DemoModalContext';

const navLinks = [
  { name: 'Home', href: '/', icon: Home },
  { name: 'Services', href: '/services', icon: Cpu, badge: 'Capabilities' },
  { name: 'Products', href: '/products', icon: Layers, badge: 'SaaS Suite' },
  { name: 'About', href: '/about', icon: Info },
  { name: 'Infrastructure', href: '/#infrastructure', icon: Building2 },
];

export default function FloatingNavbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = usePathname();
  const { openDemoModal } = useDemoModal();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [mobileMenuOpen]);

  return (
    <>
      {/* ─── Architectural Fixed Header ─── */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 flex items-center justify-center ${
          scrolled ? 'py-3' : 'py-4 sm:py-5'
        } px-4 sm:px-6 lg:px-8`}
      >
        <nav
          className={`w-full max-w-7xl flex items-center justify-between px-4 sm:px-6 rounded-2xl transition-all duration-300 ${
            scrolled
              ? 'bg-[#090D14]/95 backdrop-blur-xl border border-slate-800 shadow-2xl shadow-black/40 py-2.5 text-white'
              : 'bg-[#090D14]/80 backdrop-blur-md border border-slate-800/80 shadow-lg py-3 text-white'
          }`}
        >
          {/* Logo Branding */}
          <Link href="/" className="flex items-center gap-3 shrink-0 group">
            <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center p-1 shadow-md group-hover:border-white/30 transition-all">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/image/levroun-logo.png"
                alt="LEVROUN INDIA"
                className="w-full h-full object-contain"
              />
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-black tracking-tight text-white flex items-center gap-1 font-mono">
                LEVROUN<span className="w-1.5 h-1.5 rounded-full bg-white inline-block" />
              </span>
              <span className="text-[9px] uppercase tracking-[0.25em] text-slate-400 font-bold font-mono -mt-1">
                INDIA
              </span>
            </div>
          </Link>

          {/* Desktop Links Dock */}
          <div className="hidden lg:flex items-center gap-1 bg-[#0D121C] p-1.5 rounded-xl border border-slate-800">
            {navLinks.map((link) => {
              const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.name}
                  href={link.href}
                  className={`relative px-4 py-2 rounded-lg text-xs font-semibold tracking-wide transition-all duration-200 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-white text-slate-950 font-bold shadow-md shadow-white/5'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span>{link.name}</span>
                  {link.badge && !isActive && (
                    <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/5 text-slate-400">
                      {link.badge}
                    </span>
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right Action Suite */}
          <div className="flex items-center gap-3">
            {/* Live Operational Status */}
            <div className="hidden xl:flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-900/80 border border-slate-800 text-[11px] font-mono text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="uppercase tracking-wider text-slate-400">Hub: Erode, IN</span>
            </div>

            {/* Request Consultation Button */}
            <button
              onClick={() => openDemoModal()}
              className="hidden sm:inline-flex px-4 py-2 rounded-xl bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold uppercase tracking-wider transition-all duration-200 items-center gap-2 shadow-md cursor-pointer"
            >
              <span>Consultation</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            {/* Mobile Hamburger Trigger */}
            <button
              type="button"
              className="lg:hidden p-2 rounded-xl bg-[#0D121C] border border-slate-800 text-slate-300 hover:text-white hover:border-slate-600 transition-all cursor-pointer"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </nav>
      </header>

      {/* ─── Architectural Mobile Drawer ─── */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            className="fixed inset-0 z-[100] bg-[#070A10]/98 backdrop-blur-2xl flex flex-col text-slate-200 overflow-y-auto font-sans"
          >
            {/* Architectural Grid overlay */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

            {/* Header */}
            <div className="relative z-10 flex items-center justify-between p-5 border-b border-slate-800 bg-[#090D14]">
              <Link href="/" onClick={() => setMobileMenuOpen(false)} className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-slate-900 border border-white/10 flex items-center justify-center p-1">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src="/image/levroun-logo.png" alt="LEVROUN INDIA" className="w-full h-full object-contain" />
                </div>
                <div className="flex flex-col">
                  <span className="text-lg font-black text-white font-mono tracking-wider">
                    LEVROUN
                  </span>
                  <span className="text-[9px] uppercase tracking-widest text-slate-400 font-mono font-bold -mt-1">
                    INDIA
                  </span>
                </div>
              </Link>

              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-300 hover:text-white transition-all cursor-pointer"
                aria-label="Close menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Navigation Matrix */}
            <div className="relative z-10 flex-1 px-5 py-6 space-y-6 overflow-y-auto">
              <div className="space-y-2">
                <div className="text-[10px] font-mono tracking-[0.2em] text-slate-500 uppercase px-1 font-bold">
                  Navigation Index
                </div>

                <div className="grid grid-cols-1 gap-2.5">
                  {navLinks.map((link) => {
                    const isActive = link.href === '/' ? pathname === '/' : pathname.startsWith(link.href);
                    const Icon = link.icon;
                    return (
                      <Link
                        key={link.name}
                        href={link.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center justify-between p-4 rounded-xl border transition-all duration-200 ${
                          isActive
                            ? 'bg-white text-slate-950 font-bold border-white shadow-md'
                            : 'bg-[#0D121C] border-slate-800 text-slate-300 hover:text-white hover:border-slate-600'
                        }`}
                      >
                        <div className="flex items-center gap-3.5">
                          <div className={`w-8 h-8 rounded-lg flex items-center justify-center border ${
                            isActive ? 'bg-slate-100 border-slate-300 text-slate-950' : 'bg-slate-900 border-slate-800 text-slate-400'
                          }`}>
                            <Icon className="w-4 h-4" />
                          </div>
                          <div>
                            <div className="text-sm font-bold tracking-tight">
                              {link.name}
                            </div>
                            {link.badge && (
                              <span className={`text-[10px] font-mono ${isActive ? 'text-slate-600' : 'text-slate-500'}`}>
                                {link.badge}
                              </span>
                            )}
                          </div>
                        </div>
                        <ArrowRight className={`w-4 h-4 ${isActive ? 'text-slate-950' : 'text-slate-600'}`} />
                      </Link>
                    );
                  })}
                </div>
              </div>

              {/* Direct Inquiries */}
              <div className="p-4 rounded-xl bg-[#0D121C] border border-slate-800 space-y-3 font-mono text-xs">
                <div className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">
                  Direct Inquiries
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-300">
                  <a
                    href="tel:+918939806110"
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-black/40 border border-slate-800 text-slate-300 hover:text-white"
                  >
                    <PhoneCall className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>+91 8939806110, +91 9344709730</span>
                  </a>
                  <a
                    href="mailto:support@levroun.com"
                    className="flex items-center gap-2 p-2.5 rounded-lg bg-black/40 border border-slate-800 text-slate-300 hover:text-white"
                  >
                    <Globe className="w-3.5 h-3.5 text-white shrink-0" />
                    <span>support@levroun.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Bottom Drawer CTA */}
            <div className="relative z-10 p-5 border-t border-slate-800 bg-[#090D14] space-y-3">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  openDemoModal();
                }}
                className="w-full py-3.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 active:scale-95 transition-all cursor-pointer shadow-lg"
              >
                <span>Request Consultation</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>
              <div className="text-center text-[10px] font-mono text-slate-500">
                LEVROUN INDIA · Building What's Next.
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
