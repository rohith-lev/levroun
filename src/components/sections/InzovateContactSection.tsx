'use client';

import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, CheckCircle2, Clock, Building2, ArrowRight } from 'lucide-react';
import toast from 'react-hot-toast';
import { FadeUp } from '@/components/ui/FadeUp';

export default function InzovateContactSection() {
  const [formData, setFormData] = useState({
    name: '', email: '', phone: '', company: '', subject: 'Project Inquiry', message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please enter your name, email, and contact number.');
      return;
    }
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          phone: formData.phone,
          message: `[Subject: ${formData.subject}${formData.company ? `, Company: ${formData.company}` : ''}] ${formData.message || 'No additional details provided.'}`,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsSubmitted(true);
        toast.success('Your message has been sent to LEVROUN INDIA!');
        setFormData({ name: '', email: '', phone: '', company: '', subject: 'Project Inquiry', message: '' });
      } else {
        toast.error(data.error || 'Failed to submit form.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="relative py-28 bg-[#070A10] text-white overflow-hidden border-t border-slate-800">
      {/* Precision architectural grid background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:56px_56px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-300 text-xs font-mono uppercase tracking-widest">
            <Mail className="w-3.5 h-3.5 text-white" />
            <span>Direct Communication Channel</span>
          </div>

          <h2 className="text-3xl sm:text-5xl font-black font-mono tracking-tight text-white uppercase">
            Initiate Project Briefing
          </h2>

          <p className="text-slate-400 text-sm sm:text-base max-w-2xl mx-auto leading-relaxed">
            Connect directly with LEVROUN INDIA's enterprise architecture team. We review project requirements, scopes, and technical feasibilities with zero friction.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Contact Coordinates Cards */}
          <div className="lg:col-span-5 space-y-4">
            {/* Headquarters Card */}
            <FadeUp delay={0}>
              <div className="bg-[#0D121C] rounded-2xl border border-slate-800 p-6 transition-all hover:border-slate-600">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0 text-white">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-1">
                      Corporate Headquarters
                    </span>
                    <h4 className="text-white text-sm font-bold font-mono">LEVROUN INDIA</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      Erode Technology Corridor, Tamil Nadu, India.<br />
                      Serving clients across Tamil Nadu, India &amp; Globally.
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Response Time SLA */}
            <FadeUp delay={0.05}>
              <div className="bg-[#0D121C] rounded-2xl border border-slate-800 p-6 transition-all hover:border-slate-600">
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-slate-900 border border-slate-700 flex items-center justify-center shrink-0 text-white">
                    <Clock className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-1">
                      Consultation SLA
                    </span>
                    <h4 className="text-white text-sm font-bold font-mono">24-Hour Review Cycle</h4>
                    <p className="text-slate-400 text-xs mt-1 leading-relaxed">
                      Direct engineering evaluation within 24 business hours.<br />
                      Monday – Friday: 09:00 AM – 05:30 PM IST
                    </p>
                  </div>
                </div>
              </div>
            </FadeUp>

            {/* Email & Phone Grid */}
            <FadeUp delay={0.1}>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-[#0D121C] rounded-2xl border border-slate-800 p-5 transition-all hover:border-slate-600">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-2">
                    Electronic Mail
                  </span>
                  <a href="mailto:support@levroun.com" className="text-white text-xs font-mono font-bold hover:underline block truncate">
                    support@levroun.com
                  </a>
                </div>

                <div className="bg-[#0D121C] rounded-2xl border border-slate-800 p-5 transition-all hover:border-slate-600">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-widest text-slate-500 block mb-2">
                    Direct Line / WA
                  </span>
                  <a href="tel:+918939806110" className="text-white text-xs font-mono font-bold hover:underline block truncate mb-1">
                    +91 8939806110
                  </a>
                  <a href="tel:+919344709730" className="text-white text-xs font-mono font-bold hover:underline block truncate">
                    +91 9344709730
                  </a>
                </div>
              </div>
            </FadeUp>

            {/* Architectural Trust Strip */}
            <FadeUp delay={0.15}>
              <div className="flex items-center gap-3 px-4 py-3.5 rounded-xl bg-black/40 border border-slate-800 text-xs font-mono text-slate-400">
                <Building2 className="w-4 h-4 text-white shrink-0" />
                <span>Confidential NDA-protected consultations guaranteed.</span>
              </div>
            </FadeUp>
          </div>

          {/* Right: Architectural Contact Form */}
          <div className="lg:col-span-7">
            <FadeUp delay={0.1}>
              <div className="bg-[#0D121C] border border-slate-800 rounded-2xl p-7 sm:p-10 shadow-2xl">
                {isSubmitted ? (
                  <div className="py-14 text-center space-y-5">
                    <div className="w-16 h-16 bg-white/5 border border-white/20 text-white rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                      <CheckCircle2 className="w-8 h-8" />
                    </div>
                    <div className="space-y-2">
                      <h3 className="text-2xl font-black font-mono uppercase text-white tracking-tight">
                        Inquiry Received
                      </h3>
                      <p className="text-slate-400 max-w-sm mx-auto text-xs leading-relaxed font-mono">
                        Thank you for reaching out to <span className="text-white font-bold">LEVROUN INDIA</span>. Our senior engineering team will review your specifications and connect shortly.
                      </p>
                    </div>
                    <button
                      onClick={() => {
                        setIsSubmitted(false);
                        setFormData({ name: '', email: '', phone: '', company: '', subject: 'Project Inquiry', message: '' });
                      }}
                      className="px-6 py-3 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all cursor-pointer shadow-md"
                    >
                      Submit Another Brief
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5">
                    <div className="border-b border-slate-800 pb-4">
                      <h3 className="text-lg font-bold font-mono text-white tracking-tight uppercase">
                        Project Briefing Form
                      </h3>
                      <p className="text-slate-400 text-xs font-mono mt-1">
                        Provide project parameters for an architectural review.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                          Full Name *
                        </label>
                        <input
                          type="text"
                          name="name"
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Rohith Sharma"
                          required
                          className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 text-xs font-mono focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                          Work Email *
                        </label>
                        <input
                          type="email"
                          name="email"
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="client@company.com"
                          required
                          className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 text-xs font-mono focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="space-y-1.5">
                        <label className="block text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                          Phone / Contact *
                        </label>
                        <input
                          type="tel"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+91 98765 43210"
                          required
                          className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 text-xs font-mono focus:outline-none transition-colors"
                        />
                      </div>
                      <div className="space-y-1.5">
                        <label className="block text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                          Organization / Company
                        </label>
                        <input
                          type="text"
                          name="company"
                          value={formData.company}
                          onChange={handleChange}
                          placeholder="Enterprise Inc."
                          className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl px-3.5 py-2.5 text-white placeholder-slate-600 text-xs font-mono focus:outline-none transition-colors"
                        />
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                        Project Scope / Category
                      </label>
                      <select
                        name="subject"
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl px-3.5 py-2.5 text-white text-xs font-mono focus:outline-none transition-colors"
                      >
                        <option value="Project Inquiry" className="bg-[#0D121C]">Custom Full-Stack Web Architecture</option>
                        <option value="AI Automation" className="bg-[#0D121C]">AI &amp; Enterprise Automation Systems</option>
                        <option value="Product Demo" className="bg-[#0D121C]">LEVROUN Product Suite (SmartOps / LevERP / LevCRM)</option>
                        <option value="Cloud DevOps" className="bg-[#0D121C]">Cloud Infrastructure &amp; Managed DevOps</option>
                        <option value="Mobile App" className="bg-[#0D121C]">Mobile App Development (iOS &amp; Android)</option>
                        <option value="Partnership" className="bg-[#0D121C]">Strategic Partnership / Alliances</option>
                        <option value="General" className="bg-[#0D121C]">General Executive Inquiry</option>
                      </select>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-slate-400 font-mono text-[11px] uppercase tracking-wider">
                        Technical Scope &amp; Target Deliverables
                      </label>
                      <textarea
                        name="message"
                        rows={4}
                        value={formData.message}
                        onChange={handleChange}
                        placeholder="Detail high-level requirements, timeline targets, stack preferences, or scale expectations..."
                        className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl p-3.5 text-white placeholder-slate-600 text-xs font-mono focus:outline-none transition-colors resize-none"
                      />
                    </div>

                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full py-3.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-black text-xs font-mono uppercase tracking-widest shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60"
                    >
                      {isSubmitting ? (
                        <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                      ) : (
                        <>
                          <Send className="w-3.5 h-3.5 text-slate-950" />
                          <span>Dispatch Technical Brief</span>
                          <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
                        </>
                      )}
                    </button>
                  </form>
                )}
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}
