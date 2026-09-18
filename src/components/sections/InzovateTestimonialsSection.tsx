'use client';

import React, { useEffect, useState } from 'react';
import {
  Star,
  Quote,
  ExternalLink,
  Loader2,
  Building2,
  ShieldCheck,
  TrendingUp,
  Award,
  ChevronRight
} from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeUp } from '@/components/ui/FadeUp';
import TextReveal from '@/components/ui/TextReveal';

interface TestimonialItem {
  _id?: string;
  name: string;
  role: string;
  company?: string;
  story?: string;
  quote?: string;
  image?: string;
  website?: string;
  rating?: number;
  _isSample?: boolean;
}

const SAMPLE_TESTIMONIALS: TestimonialItem[] = [
  {
    name: 'Dr. M. Vairavel',
    role: 'Founder',
    company: 'Kalaivani Publications',
    quote:
      "LEVROUN INDIA's engineering team transformed our vision into a high-performing digital ecosystem. Their technical rigor, proactive communication, and speed exceeded every expectation.",
    website: 'https://kalaivanipublications.com/',
    rating: 5,
    _isSample: true,
  },
  {
    name: 'N Hariharen',
    role: 'Founder',
    company: 'Shine IAS Academy',
    quote:
      'LEVROUN INDIA engineered a fast, reliable, and frictionless web portal for our students. Their product-first thinking helped us scale our digital reach effortlessly.',
    website: 'http://www.shineiasacademy.in/',
    rating: 5,
    _isSample: true,
  },
  {
    name: 'R Suresh',
    role: 'Managing Director',
    company: 'Bhavani Engineering',
    quote:
      'They architected an industrial enterprise software solution for our manufacturing workflows. Rock-solid stability, zero downtime, and exceptional ongoing technical support.',
    website: 'https://www.bhavaniengineering.com',
    rating: 5,
    _isSample: true,
  },
  {
    name: 'S Murugan',
    role: 'Owner',
    company: 'Sree Murugan Electronics',
    quote:
      'Clean architecture, lightning-fast pages, and intuitive UX for our e-commerce platform. LEVROUN INDIA is our go-to technology partner.',
    website: 'https://www.sreemuruganelectronics.in/',
    rating: 5,
    _isSample: true,
  },
  {
    name: 'Dinesh',
    role: 'Managing Director',
    company: 'Dinesh Exports',
    quote:
      'The custom software automated our supply-chain tracking from scratch. Transparent timelines, senior engineering talent, and flawless delivery.',
    website: 'https://dineshexports.com/',
    rating: 5,
    _isSample: true,
  },
  {
    name: 'Annapoorani Group',
    role: 'Executive Director',
    company: 'Annapoorani Textiles',
    quote:
      'Elevated our digital brand experience with world-class design and blazing performance. Highly recommend LEVROUN INDIA for mission-critical software.',
    website: 'https://annapooranigroup.in/',
    rating: 5,
    _isSample: true,
  },
];

const TRUST_STATS = [
  { label: 'Client Satisfaction', val: '99.4%', icon: Award },
  { label: 'On-Time Delivery', val: '100%', icon: ShieldCheck },
  { label: 'Revenue Growth Impact', val: '3.8x', icon: TrendingUp },
];

export default function InzovateTestimonialsSection() {
  const [items, setItems] = useState<TestimonialItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [isSampleData, setIsSampleData] = useState(false);

  useEffect(() => {
    let isMounted = true;

    async function loadTestimonials() {
      try {
        const res = await fetch('/api/testimonials');
        if (!res.ok) throw new Error('API error');
        const data = await res.json();

        if (!isMounted) return;

        if (data?.testimonials && Array.isArray(data.testimonials) && data.testimonials.length > 0) {
          setItems(data.testimonials);
          setIsSampleData(false);
        } else {
          setItems(SAMPLE_TESTIMONIALS);
          setIsSampleData(true);
        }
      } catch {
        if (isMounted) {
          setItems(SAMPLE_TESTIMONIALS);
          setIsSampleData(true);
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    }

    loadTestimonials();
    return () => { isMounted = false; };
  }, []);

  return (
    <section
      id="testimonials"
      className="relative py-28 bg-white text-slate-900 overflow-hidden border-t border-slate-200"
    >
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000008_1px,transparent_1px),linear-gradient(to_bottom,#00000008_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      {/* Ambient glows */}
      <motion.div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[300px] pointer-events-none"
        style={{ background: 'radial-gradient(ellipse, rgba(251,191,36,0.05) 0%, transparent 70%)', filter: 'blur(60px)' }}
        animate={{ opacity: [0.4, 0.9, 0.4] }}
        transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <FadeUp direction="down">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-300 text-slate-800 text-xs font-semibold uppercase tracking-wider">
              <Quote className="w-3.5 h-3.5 text-amber-500" />
              <span>Client Endorsements</span>
            </div>
          </FadeUp>

          <FadeUp delay={0.1}>
            <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-slate-950">
              <TextReveal delay={0.15} stagger={0.04} as="span">
                Trusted by Visionary Founders &amp; Industry Leaders
              </TextReveal>
            </h2>
          </FadeUp>

          <FadeUp delay={0.2}>
            <p className="text-slate-600 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto">
              Discover how partnering with <span className="font-semibold text-slate-950">LEVROUN INDIA</span> empowers startups and enterprises to ship resilient software platforms.
            </p>
          </FadeUp>

          {/* Social Proof Badges */}
          <motion.div
            className="pt-2 flex flex-wrap items-center justify-center gap-4 sm:gap-8"
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            {TRUST_STATS.map((stat, i) => {
              const Icon = stat.icon;
              return (
                <motion.div
                  key={i}
                  whileHover={{ scale: 1.05, y: -2 }}
                  className="flex items-center gap-2.5 px-4 py-2 rounded-xl bg-slate-50 border border-slate-200 cursor-default"
                >
                  <div className="w-7 h-7 rounded-lg bg-slate-200/60 flex items-center justify-center text-amber-600">
                    <Icon className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <div className="text-sm font-extrabold text-slate-950 leading-none">{stat.val}</div>
                    <div className="text-[11px] text-slate-500 font-medium">{stat.label}</div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </div>

        {/* Loading Spinner */}
        {loading && (
          <div className="flex flex-col items-center justify-center py-24 gap-4">
            <Loader2 className="w-8 h-8 text-slate-900 animate-spin" />
            <p className="text-slate-500 text-sm font-medium">Fetching client feedback…</p>
          </div>
        )}

        {/* Content */}
        {!loading && (
          <>
            {isSampleData && (
              <div className="mb-10 text-center">
                <span className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-slate-100 border border-slate-200 text-slate-700 text-xs font-semibold">
                  <span className="w-2 h-2 rounded-full bg-slate-900 animate-pulse" />
                  Showing sample showcase reviews. Add live client stories from the Admin CMS.
                </span>
              </div>
            )}

            {/* Testimonials Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
              {items.map((item, idx) => {
                const reviewText = item.story || item.quote || '';
                const ratingCount = Math.max(1, Math.min(5, item.rating || 5));
                const avatarChar = (item.name || 'U').charAt(0).toUpperCase();

                return (
                  <motion.div
                    key={item._id || item.name + idx}
                    initial={{ opacity: 0, y: 50, scale: 0.96 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    viewport={{ once: true, margin: '-50px' }}
                    transition={{ duration: 0.6, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                    whileHover={{ y: -6 }}
                    className="group relative bg-white border border-slate-200 hover:border-amber-200 rounded-2xl p-7 sm:p-8 transition-colors duration-300 hover:shadow-2xl hover:shadow-amber-500/8 flex flex-col justify-between h-full overflow-hidden cursor-default"
                  >
                    {/* Hover glow */}
                    <div className="absolute inset-0 bg-gradient-to-br from-amber-50/0 via-amber-50/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-2xl" />

                    <div>
                      <div className="flex items-center justify-between mb-6">
                        {/* Star Rating Badge */}
                        <motion.div
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-md bg-slate-50 border border-slate-200 text-slate-900"
                          whileHover={{ scale: 1.05 }}
                        >
                          <div className="flex items-center gap-0.5 text-amber-500">
                            {[...Array(ratingCount)].map((_, i) => (
                              <motion.div
                                key={i}
                                initial={{ opacity: 0, scale: 0 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: idx * 0.08 + i * 0.07 }}
                              >
                                <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                              </motion.div>
                            ))}
                          </div>
                          <span className="text-xs font-bold text-slate-900 ml-1">
                            {ratingCount}.0
                          </span>
                        </motion.div>

                        <div className="w-8 h-8 rounded-lg bg-slate-100 border border-slate-200 flex items-center justify-center text-amber-600 group-hover:bg-amber-50 group-hover:border-amber-200 transition-all duration-200">
                          <Quote className="w-4 h-4" />
                        </div>
                      </div>

                      <p className="text-slate-700 text-sm sm:text-base leading-relaxed mb-8 italic">
                        &ldquo;{reviewText}&rdquo;
                      </p>
                    </div>

                    <div className="pt-6 border-t border-slate-100 flex items-center justify-between gap-4">
                      <div className="flex items-center gap-3.5 min-w-0">
                        {item.image ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={item.image}
                            alt={item.name}
                            className="w-10 h-10 rounded-xl object-cover border border-slate-200 flex-shrink-0"
                          />
                        ) : (
                          <motion.div
                            className="w-10 h-10 rounded-xl bg-slate-950 text-white font-bold flex items-center justify-center text-sm flex-shrink-0 group-hover:bg-amber-500 transition-colors duration-300"
                            whileHover={{ scale: 1.1 }}
                          >
                            {avatarChar}
                          </motion.div>
                        )}

                        <div className="min-w-0">
                          <h4 className="text-sm sm:text-base font-bold text-slate-950 truncate">
                            {item.name}
                          </h4>
                          <div className="flex items-center gap-1.5 text-xs text-slate-500 font-medium truncate">
                            <span>{item.role}</span>
                            {item.company && (
                              <>
                                <span className="text-slate-300">•</span>
                                <span className="text-slate-700 font-semibold inline-flex items-center gap-1 truncate">
                                  <Building2 className="w-3 h-3 text-slate-400 flex-shrink-0" />
                                  {item.company}
                                </span>
                              </>
                            )}
                          </div>
                        </div>
                      </div>

                      {item.website && (
                        <a
                          href={item.website}
                          target="_blank"
                          rel="noreferrer"
                          className="p-2 rounded-lg bg-slate-100 hover:bg-slate-950 hover:text-white border border-slate-200 text-slate-700 transition-all flex-shrink-0"
                          title={`Visit ${item.company || item.name} website`}
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Bottom Call to Action strip */}
            <motion.div
              className="mt-16 text-center"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="inline-flex flex-col sm:flex-row items-center gap-4 p-4 sm:px-6 sm:py-3 rounded-xl bg-slate-50 border border-slate-200">
                <span className="text-sm font-semibold text-slate-800">
                  Ready to experience senior engineering rigor for your digital product?
                </span>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-slate-950 hover:bg-amber-500 text-white text-xs sm:text-sm font-bold shadow-md transition-all"
                >
                  <span>Build With Us</span>
                  <ChevronRight className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </>
        )}
      </div>
    </section>
  );
}
