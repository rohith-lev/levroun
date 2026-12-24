'use client';

import { useState, FormEvent } from 'react';
import { useRouter } from "next/navigation";
import { signIn } from 'next-auth/react';
import { motion } from 'framer-motion';
import { Eye, EyeOff, AlertCircle, Loader2, Shield } from 'lucide-react';

export default function AdminLoginPage() {
  const router=useRouter();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await signIn('credentials', {
      email,
      password,
      redirect:false,
    }).catch(()=>null);

    setLoading(false);

    if (!result?.ok || result?.error) {
      setError('Invalid email or password. Please try again.');
    } else {
      router.replace('/admin/dashboard');router.refresh();
    }
  }

  return (
    <div className="min-h-screen bg-[#070A10] flex items-center justify-center p-4 relative overflow-hidden">
      {/* Precision grid */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff08_1px,transparent_1px),linear-gradient(to_bottom,#ffffff08_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative w-full max-w-sm"
      >
        {/* Brand Header */}
        <div className="flex flex-col items-center mb-8">
          <div className="w-14 h-14 rounded-2xl bg-[#0D121C] border border-white/10 flex items-center justify-center p-2 mb-4 shadow-xl">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/image/levroun-logo.png" alt="Levroun" className="w-full h-full object-contain" />
          </div>
          <h1 className="text-xl font-black tracking-tight text-white">LEVROUN CMS</h1>
          <p className="text-xs text-slate-400 mt-1 font-mono uppercase tracking-wider">
            Central Management System
          </p>
        </div>

        {/* Card */}
        <div className="bg-[#0C1018] border border-white/10 rounded-2xl p-7 sm:p-8 shadow-2xl">
          <form onSubmit={handleSubmit} className="space-y-4">
            {error && (
              <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 text-xs">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                {error}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Email
              </label>
              <input
                id="admin-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@levroun.com"
                required
                className="w-full px-3.5 py-2.5 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-white transition-all font-mono"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                Password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full px-3.5 py-2.5 pr-11 rounded-xl bg-black/40 border border-white/10 text-white placeholder-slate-600 text-sm focus:outline-none focus:border-white transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              id="admin-login-submit"
              type="submit"
              disabled={loading}
              className="w-full py-3 mt-2 rounded-xl bg-white hover:bg-slate-200 text-slate-950 text-xs font-bold uppercase tracking-wider shadow-lg transition-all disabled:opacity-60 flex items-center justify-center gap-2 cursor-pointer"
            >
              {loading ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin text-slate-950" />
                  Authenticating…
                </>
              ) : (
                'Access Control Panel'
              )}
            </button>
          </form>
        </div>

        <div className="flex items-center justify-center gap-2 text-center text-xs text-slate-600 mt-6">
          <Shield className="w-3.5 h-3.5" />
          <span>Protected Administrative Interface · LEVROUN INDIA</span>
        </div>
      </motion.div>
    </div>
  );
}
