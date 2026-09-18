'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Trash2, Edit2, Loader2, Save, X, Eye, EyeOff, Star, Globe, Building2 } from 'lucide-react';
import toast from 'react-hot-toast';

interface Testimonial {
  _id: string;
  name: string;
  role: string;
  company?: string;
  story: string;
  image: string;
  website?: string;
  rating: number;
  isVisible: boolean;
  order: number;
}

const emptyForm = {
  name: '',
  role: '',
  company: '',
  story: '',
  image: '',
  website: '',
  rating: 5,
  isVisible: true,
  order: 0,
};

export default function TestimonialsAdmin() {
  const [testimonials, setTestimonials] = useState<Testimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [isEditing, setIsEditing] = useState<string | null>(null);
  const [isCreating, setIsCreating] = useState(false);
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    fetchTestimonials();
  }, []);

  async function fetchTestimonials() {
    try {
      const res = await fetch('/api/admin/testimonials');
      const data = await res.json();
      setTestimonials(Array.isArray(data) ? data : []);
    } catch {
      toast.error('Failed to load testimonials');
    } finally {
      setLoading(false);
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    try {
      const url = isEditing ? `/api/admin/testimonials/${isEditing}` : '/api/admin/testimonials';
      const method = isEditing ? 'PUT' : 'POST';

      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });

      if (!res.ok) throw new Error('Failed to save');

      toast.success(`Testimonial ${isEditing ? 'updated' : 'created'}`);
      setIsCreating(false);
      setIsEditing(null);
      setForm(emptyForm);
      fetchTestimonials();
    } catch {
      toast.error('Something went wrong');
    }
  }

  async function handleDelete(id: string) {
    if (!confirm('Are you sure you want to delete this testimonial?')) return;
    try {
      const res = await fetch(`/api/admin/testimonials/${id}`, { method: 'DELETE' });
      if (!res.ok) throw new Error('Failed to delete');
      toast.success('Deleted successfully');
      fetchTestimonials();
    } catch {
      toast.error('Failed to delete');
    }
  }

  async function toggleVisibility(id: string, current: boolean) {
    try {
      const res = await fetch(`/api/admin/testimonials/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ isVisible: !current }),
      });
      if (!res.ok) throw new Error('Failed to update');
      fetchTestimonials();
    } catch {
      toast.error('Failed to update visibility');
    }
  }

  function startEdit(t: Testimonial) {
    setForm({
      name: t.name,
      role: t.role,
      company: t.company ?? '',
      story: t.story,
      image: t.image ?? '',
      website: t.website ?? '',
      rating: t.rating ?? 5,
      isVisible: t.isVisible,
      order: t.order,
    });
    setIsEditing(t._id);
    setIsCreating(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function cancelForm() {
    setIsCreating(false);
    setIsEditing(null);
    setForm(emptyForm);
  }

  return (
    <div className="p-6 md:p-8 max-w-6xl mx-auto space-y-8">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-white">Testimonials</h1>
          <p className="text-sm text-slate-400">
            Manage client reviews displayed on the website. When no testimonials exist, sample data is shown automatically.
          </p>
        </div>
        <button
          onClick={() => {
            setForm({ ...emptyForm, order: testimonials.length });
            setIsCreating(true);
            setIsEditing(null);
          }}
          className="flex items-center gap-2 px-4 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors"
        >
          <Plus className="w-4 h-4" /> Add Testimonial
        </button>
      </div>

      {/* Create / Edit Form */}
      <AnimatePresence>
        {(isCreating || isEditing) && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <form onSubmit={handleSubmit} className="p-6 bg-white/5 border border-white/10 rounded-2xl space-y-4 mb-8">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-semibold text-white">
                  {isEditing ? 'Edit' : 'Create'} Testimonial
                </h2>
                <button type="button" onClick={cancelForm} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Row 1: Name + Role */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Client Name *
                  </label>
                  <input
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full bg-[#0D1117] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none placeholder:text-slate-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Role / Designation *
                  </label>
                  <input
                    required
                    value={form.role}
                    onChange={(e) => setForm({ ...form, role: e.target.value })}
                    placeholder="e.g. Founder, Managing Director"
                    className="w-full bg-[#0D1117] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Row 2: Company + Website */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                    <Building2 className="w-3 h-3" /> Company
                  </label>
                  <input
                    value={form.company}
                    onChange={(e) => setForm({ ...form, company: e.target.value })}
                    placeholder="e.g. Acme Corp"
                    className="w-full bg-[#0D1117] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none placeholder:text-slate-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                    <Globe className="w-3 h-3" /> Website URL
                  </label>
                  <input
                    type="url"
                    value={form.website}
                    onChange={(e) => setForm({ ...form, website: e.target.value })}
                    placeholder="https://example.com"
                    className="w-full bg-[#0D1117] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none placeholder:text-slate-600"
                  />
                </div>
              </div>

              {/* Row 3: Image URL + Order */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Photo / Avatar URL
                  </label>
                  <input
                    value={form.image}
                    onChange={(e) => setForm({ ...form, image: e.target.value })}
                    placeholder="https://... (leave blank for initials avatar)"
                    className="w-full bg-[#0D1117] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none placeholder:text-slate-600"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                    Display Order
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={form.order}
                    onChange={(e) => setForm({ ...form, order: parseInt(e.target.value) || 0 })}
                    className="w-full bg-[#0D1117] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              {/* Rating */}
              <div className="space-y-2">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider flex items-center gap-1">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" /> Rating
                </label>
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setForm({ ...form, rating: star })}
                      className="transition-transform hover:scale-110"
                    >
                      <Star
                        className={`w-6 h-6 transition-colors ${
                          star <= form.rating
                            ? 'fill-amber-400 text-amber-400'
                            : 'text-slate-600 fill-transparent'
                        }`}
                      />
                    </button>
                  ))}
                  <span className="text-sm text-slate-400 ml-2">{form.rating} / 5</span>
                </div>
              </div>

              {/* Story / Quote */}
              <div className="space-y-1">
                <label className="text-xs text-slate-400 font-semibold uppercase tracking-wider">
                  Testimonial / Quote *
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.story}
                  onChange={(e) => setForm({ ...form, story: e.target.value })}
                  placeholder="What did the client say about working with LEVROUN INDIA?"
                  className="w-full bg-[#0D1117] border border-white/10 rounded-lg px-3 py-2 text-sm text-white focus:border-orange-500 focus:outline-none placeholder:text-slate-600 resize-none"
                />
              </div>

              {/* Visibility */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="isVisible"
                  checked={form.isVisible}
                  onChange={(e) => setForm({ ...form, isVisible: e.target.checked })}
                  className="rounded border-white/10 bg-[#0D1117] text-orange-500 focus:ring-orange-500"
                />
                <label htmlFor="isVisible" className="text-sm text-slate-300">
                  Visible on website
                </label>
              </div>

              <div className="flex justify-end gap-3 pt-4">
                <button
                  type="button"
                  onClick={cancelForm}
                  className="px-4 py-2 text-slate-400 hover:text-white text-sm transition-colors"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-2 px-5 py-2 bg-orange-500 hover:bg-orange-600 text-white rounded-lg text-sm font-medium transition-colors"
                >
                  <Save className="w-4 h-4" /> {isEditing ? 'Save Changes' : 'Create Testimonial'}
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Testimonial Cards */}
      {loading ? (
        <div className="flex justify-center py-12">
          <Loader2 className="w-8 h-8 text-orange-500 animate-spin" />
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {testimonials.map((t) => (
            <div
              key={t._id}
              className={`p-5 rounded-2xl border transition-all ${
                t.isVisible ? 'bg-white/5 border-white/10' : 'bg-white/5 border-red-500/30 opacity-70'
              }`}
            >
              {/* Card Header */}
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  {t.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={t.image}
                      alt={t.name}
                      className="w-10 h-10 rounded-full object-cover border border-white/20 flex-shrink-0"
                    />
                  ) : (
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-500 text-white font-bold flex items-center justify-center text-sm flex-shrink-0">
                      {t.name.charAt(0).toUpperCase()}
                    </div>
                  )}
                  <div className="min-w-0">
                    <h3 className="font-semibold text-white text-sm truncate">{t.name}</h3>
                    <p className="text-xs text-orange-400 truncate">
                      {t.role}
                      {t.company ? <span className="text-slate-400">, {t.company}</span> : null}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-1 flex-shrink-0">
                  <button
                    onClick={() => toggleVisibility(t._id, t.isVisible)}
                    className={`p-1.5 rounded-lg transition-colors ${
                      t.isVisible
                        ? 'text-slate-400 hover:text-white hover:bg-white/10'
                        : 'text-red-400 hover:text-red-300 hover:bg-red-500/10'
                    }`}
                    title={t.isVisible ? 'Hide from website' : 'Show on website'}
                  >
                    {t.isVisible ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
                  </button>
                  <button
                    onClick={() => startEdit(t)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors"
                    title="Edit"
                  >
                    <Edit2 className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDelete(t._id)}
                    className="p-1.5 rounded-lg text-slate-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    title="Delete"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Rating Stars */}
              {t.rating > 0 && (
                <div className="flex items-center gap-0.5 mb-2">
                  {[...Array(Math.min(5, t.rating))].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  ))}
                </div>
              )}

              {/* Quote */}
              <p className="text-sm text-slate-300 line-clamp-3 italic">&quot;{t.story}&quot;</p>

              {/* Website Link */}
              {t.website && (
                <a
                  href={t.website}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-flex items-center gap-1 text-xs text-slate-500 hover:text-cyan-400 transition-colors"
                >
                  <Globe className="w-3 h-3" />
                  {t.website.replace(/^https?:\/\//, '').replace(/\/$/, '')}
                </a>
              )}

              {/* Order badge */}
              <div className="mt-3 flex items-center justify-between">
                <span className="text-[10px] text-slate-600 font-mono">Order #{t.order}</span>
                {!t.isVisible && (
                  <span className="text-[10px] px-2 py-0.5 rounded-full bg-red-500/10 text-red-400 border border-red-500/20">
                    Hidden
                  </span>
                )}
              </div>
            </div>
          ))}

          {testimonials.length === 0 && (
            <div className="col-span-full py-16 text-center bg-white/5 rounded-2xl border border-white/10 space-y-3">
              <Star className="w-10 h-10 text-amber-500/40 mx-auto" />
              <p className="text-slate-400 font-semibold">No testimonials yet.</p>
              <p className="text-slate-600 text-sm max-w-sm mx-auto">
                Add your first testimonial above. Until you add real data, the website will show sample placeholder cards.
              </p>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
