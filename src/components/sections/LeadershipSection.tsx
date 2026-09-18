'use client';

import React from 'react';
import { Mail, CheckCircle2, Shield } from 'lucide-react';
import { FadeUp } from '@/components/ui/FadeUp';

const LinkedinIcon = () => (
  <svg viewBox="0 0 24 24" className="w-4 h-4" fill="currentColor">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export interface LeaderMember {
  name: string;
  role: string;
  subtitle: string;
  bio: string;
  focusAreas: string[];
  image: string;
  linkedin?: string;
  email?: string;
}

export const LEADERSHIP_TEAM: LeaderMember[] = [
  {
    name: 'Rohith T',
    role: 'Founder & CEO',
    subtitle: 'Strategic Vision & Technology Direction',
    bio: 'Leads LEVROUN INDIA with a mission to architect high-performance custom software, scalable enterprise platforms, and digital products for startups and global enterprises.',
    focusAreas: ['Corporate Vision', 'AI Strategy', 'Product Architecture'],
    image: '/image/Team/rohith.jpeg',
    linkedin: 'https://in.linkedin.com/in/rohith-t-4a9b73294',
    email: 'rohith@levroun.com',
  },
  {
    name: 'Chitra Priya G',
    role: 'Co-Founder & COO',
    subtitle: 'Operations & Delivery Excellence',
    bio: 'Drives operational rigor, execution frameworks, and quality delivery across all LEVROUN INDIA client projects and proprietary software releases.',
    focusAreas: ['Operations Strategy', 'Client Success', 'Delivery Governance'],
    image: '/image/Team/chitrapriya.jpeg',
    linkedin: 'https://levroun.com',
    email: 'chitra@levroun.com',
  },
  {
    name: 'Logu Prasath P',
    role: 'Co-Founder & CFO',
    subtitle: 'Finance & Growth Strategy',
    bio: 'Directs financial governance, strategic investments, and capital efficiency to scale LEVROUN INDIA into a sustainable, high-growth technology powerhouse.',
    focusAreas: ['Financial Strategy', 'Growth Investments', 'Capital Planning'],
    image: '/image/Team/loguprasath.jpeg',
    linkedin: 'https://www.linkedin.com/in/logu-prasath-p-5ab7762b5',
    email: 'logu@levroun.com',
  },
  {
    name: 'Sarvesh M',
    role: 'Co-Founder & CMO',
    subtitle: 'Marketing & Brand Strategy',
    bio: 'Heads LEVROUN INDIA\'s global brand narrative, client acquisition programs, and strategic market expansion across national and international sectors.',
    focusAreas: ['Brand Strategy', 'Market Expansion', 'Client Partnerships'],
    image: '/image/Team/sarvesh.jpeg',
    linkedin: 'https://levroun.com',
    email: 'sarvesh@levroun.com',
  },
];

export default function LeadershipSection() {
  return (
    <section className="relative py-28 bg-[#090D14] text-white overflow-hidden border-t border-slate-800">
      {/* Crisp Architectural Grid Line */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:64px_64px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-semibold uppercase tracking-widest">
            <Shield className="w-3.5 h-3.5 text-white" />
            <span>Executive Governance</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black tracking-tight text-white">
            Leadership Team
          </h2>

          <p className="text-xl sm:text-2xl font-bold text-slate-200">
            Meet the visionaries driving innovation
          </p>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Our founding leadership unites engineering mastery, enterprise discipline, and long-term customer commitment to deliver scalable technology systems.
          </p>
        </div>

        {/* Leadership Grid - High-contrast B&W photography */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
          {LEADERSHIP_TEAM.map((member, idx) => (
            <FadeUp key={member.name} delay={idx * 0.1}>
              <div className="group relative bg-[#0D121C] border border-slate-800 hover:border-slate-500 rounded-2xl p-5 transition-all duration-300 hover:shadow-2xl hover:shadow-black flex flex-col justify-between h-full overflow-hidden">
                <div>
                  {/* Black & White Photo Container */}
                  <div className="relative w-full aspect-[4/5] rounded-xl overflow-hidden mb-5 bg-slate-900 border border-white/5">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={member.image}
                      alt={member.name}
                      className="w-full h-full object-cover object-top filter grayscale contrast-125 brightness-95 group-hover:scale-105 group-hover:contrast-110 transition-all duration-500"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0D121C] via-transparent to-transparent opacity-80" />
                    <div className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-black/80 backdrop-blur-md border border-white/10 text-[11px] font-semibold text-slate-200">
                      {member.role}
                    </div>
                  </div>

                  {/* Leader Name & Subtitle */}
                  <h3 className="text-xl font-bold text-white tracking-tight">
                    {member.name}
                  </h3>
                  <p className="text-xs font-medium text-slate-400 mt-1 mb-4">
                    {member.subtitle}
                  </p>

                  {/* Bio */}
                  <p className="text-slate-300 text-xs leading-relaxed mb-5">
                    {member.bio}
                  </p>

                  {/* Focus Areas */}
                  <div className="space-y-2 mb-6 pt-4 border-t border-white/5">
                    <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold block">
                      Core Discipline
                    </span>
                    {member.focusAreas.map((area) => (
                      <div key={area} className="flex items-center gap-2 text-xs text-slate-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-white shrink-0" />
                        <span>{area}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Footer Socials / Action */}
                <div className="pt-4 border-t border-slate-800 flex items-center justify-between">
                  <span className="text-[11px] font-semibold tracking-wider text-slate-500 uppercase">
                    LEVROUN INDIA
                  </span>
                  <div className="flex items-center gap-2">
                    {member.linkedin && (
                      <a
                        href={member.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="w-8 h-8 rounded-lg bg-black border border-slate-800 hover:border-slate-400 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                        aria-label={`${member.name} LinkedIn`}
                      >
                        <LinkedinIcon />
                      </a>
                    )}
                    {member.email && (
                      <a
                        href={`mailto:${member.email}`}
                        className="w-8 h-8 rounded-lg bg-black border border-slate-800 hover:border-slate-400 flex items-center justify-center text-slate-400 hover:text-white transition-colors"
                        aria-label={`Email ${member.name}`}
                      >
                        <Mail className="w-4 h-4" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            </FadeUp>
          ))}
        </div>
      </div>
    </section>
  );
}

