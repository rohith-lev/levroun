'use client';

import React, { useState } from 'react';
import { X, CheckCircle2, Building, User, Mail, Phone, MessageSquare, ArrowRight, Shield } from 'lucide-react';
import toast from 'react-hot-toast';

interface DemoRequestModalProps {
  isOpen: boolean;
  onClose: () => void;
  defaultService?: string;
}

export default function DemoRequestModal({
  isOpen,
  onClose,
  defaultService = 'All Services'
}: DemoRequestModalProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    company: '',
    service: defaultService,
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) {
      toast.error('Please fill in your name, email, and phone number.');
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
          message: `[Consultation Request - Track: ${formData.service}${formData.company ? `, Company: ${formData.company}` : ''}] ${formData.message || 'Consultation requested via modal.'}`,
        }),
      });
      const data = await res.json();
      if (res.ok) {
        setIsSubmitted(true);
        toast.success('Your consultation request has been dispatched to LEVROUN INDIA.');
      } else {
        toast.error(data.error || 'Submission failed.');
      }
    } catch {
      toast.error('Network error. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleResetAndClose = () => {
    setIsSubmitted(false);
    setFormData({ name: '', email: '', phone: '', company: '', service: 'All Services', message: '' });
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto font-sans">
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="fixed inset-0 bg-black/80 backdrop-blur-md transition-opacity duration-200"
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-lg bg-[#0D121C] border border-slate-800 rounded-2xl shadow-2xl z-10 my-8 overflow-hidden text-white">
        {/* Precision top border accent */}
        <div className="h-1 w-full bg-white" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="p-6 sm:p-8">
          {isSubmitted ? (
            <div className="py-10 text-center space-y-5">
              <div className="w-16 h-16 bg-white/5 border border-white/20 text-white rounded-2xl flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div className="space-y-2">
                <h3 className="text-2xl font-black font-mono uppercase text-white tracking-tight">
                  Request Dispatched
                </h3>
                <p className="text-slate-400 text-xs font-mono max-w-sm mx-auto leading-relaxed">
                  Thank you for reaching out to <span className="text-white font-bold">LEVROUN INDIA</span>. An enterprise architect will connect with you within 24 business hours.
                </p>
              </div>
              <button
                onClick={handleResetAndClose}
                className="px-6 py-2.5 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-bold text-xs uppercase tracking-wider transition-all inline-flex items-center gap-2 mx-auto cursor-pointer"
              >
                <span>Close Dialog</span>
                <X className="w-4 h-4" />
              </button>
            </div>
          ) : (
            <div>
              {/* Header */}
              <div className="mb-6 space-y-2">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-slate-300 text-[10px] font-mono font-bold uppercase tracking-widest">
                  <Shield className="w-3 h-3 text-white" />
                  <span>Executive Consultation</span>
                </div>
                <h2 className="text-2xl font-black font-mono uppercase tracking-tight text-white">
                  Schedule Project Briefing
                </h2>
                <p className="text-slate-400 text-xs font-mono">
                  Direct engagement with our technical and delivery architects.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4 text-xs font-mono">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="block text-slate-400 text-[10px] uppercase tracking-wider">
                      Your Name *
                    </label>
                    <div className="relative">
                      <User className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="text" name="name" value={formData.name} onChange={handleChange}
                        placeholder="John Doe" required
                        className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl pl-8 pr-3 py-2.5 text-white placeholder-slate-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-slate-400 text-[10px] uppercase tracking-wider">
                      Work Email *
                    </label>
                    <div className="relative">
                      <Mail className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="email" name="email" value={formData.email} onChange={handleChange}
                        placeholder="john@company.com" required
                        className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl pl-8 pr-3 py-2.5 text-white placeholder-slate-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div className="space-y-1">
                    <label className="block text-slate-400 text-[10px] uppercase tracking-wider">
                      Phone Number *
                    </label>
                    <div className="relative">
                      <Phone className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="tel" name="phone" value={formData.phone} onChange={handleChange}
                        placeholder="+91 98765 43210" required
                        className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl pl-8 pr-3 py-2.5 text-white placeholder-slate-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                  <div className="space-y-1">
                    <label className="block text-slate-400 text-[10px] uppercase tracking-wider">
                      Company Name
                    </label>
                    <div className="relative">
                      <Building className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                      <input
                        type="text" name="company" value={formData.company} onChange={handleChange}
                        placeholder="Company Inc."
                        className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl pl-8 pr-3 py-2.5 text-white placeholder-slate-600 focus:outline-none transition-colors"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-400 text-[10px] uppercase tracking-wider">
                    Target Capability / Platform
                  </label>
                  <select
                    name="service" value={formData.service} onChange={handleChange}
                    className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl px-3 py-2.5 text-white focus:outline-none transition-colors"
                  >
                    <option value="All Services" className="bg-[#0D121C]">Custom Full-Stack Architecture</option>
                    <option value="AI Automation" className="bg-[#0D121C]">AI &amp; Enterprise Automation Systems</option>
                    <option value="SmartOps AI" className="bg-[#0D121C]">SmartOps AI — Intelligent Ops</option>
                    <option value="LevERP" className="bg-[#0D121C]">LevERP — Enterprise Resource Planning</option>
                    <option value="LevCRM" className="bg-[#0D121C]">LevCRM — Sales &amp; Growth Engine</option>
                    <option value="LevPay" className="bg-[#0D121C]">LevPay — Smart Invoicing &amp; Billing</option>
                    <option value="Cloud DevOps" className="bg-[#0D121C]">Cloud Architecture &amp; DevOps</option>
                    <option value="Mobile App Development" className="bg-[#0D121C]">Mobile App Engineering (iOS &amp; Android)</option>
                  </select>
                </div>

                <div className="space-y-1">
                  <label className="block text-slate-400 text-[10px] uppercase tracking-wider">
                    Project Parameters / Scope Brief
                  </label>
                  <div className="relative">
                    <MessageSquare className="w-3.5 h-3.5 text-slate-500 absolute left-3 top-3 pointer-events-none" />
                    <textarea
                      name="message" rows={3} value={formData.message} onChange={handleChange}
                      placeholder="High-level milestones, technology requirements, or targets..."
                      className="w-full bg-black/40 border border-slate-800 focus:border-white rounded-xl pl-8 pr-3 py-2.5 text-white placeholder-slate-600 focus:outline-none transition-colors resize-none"
                    />
                  </div>
                </div>

                <button
                  type="submit" disabled={isSubmitting}
                  className="w-full py-3 rounded-xl bg-white hover:bg-slate-200 text-slate-950 font-black text-xs uppercase tracking-wider shadow-lg transition-all flex items-center justify-center gap-2 cursor-pointer disabled:opacity-60 mt-2"
                >
                  {isSubmitting ? (
                    <div className="w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin" />
                  ) : (
                    <>
                      <span>Dispatch Request</span>
                      <ArrowRight className="w-3.5 h-3.5 text-slate-950" />
                    </>
                  )}
                </button>

                <p className="text-center text-[10px] text-slate-500 pt-1">
                  LEVROUN INDIA enforces strict confidentiality and non-disclosure standards.
                </p>
              </form>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
