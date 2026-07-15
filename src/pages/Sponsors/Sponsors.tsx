import React, { useState, useEffect } from 'react';
import { API_BASE_URL } from '../../config';
import { Megaphone, ExternalLink, Plus, X, Trash2, Phone, Mail, MapPin } from 'lucide-react';
import toast, { Toaster } from 'react-hot-toast';

const Sponsors: React.FC = () => {
  const [ads, setAds] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('');
  const [desc, setDesc] = useState('');
  const [img,  setImg]  = useState('');
  const [link, setLink] = useState('');
  const [type, setType] = useState<'card'|'banner'>('card');

  // Contact form
  const [cName,  setCName]  = useState('');
  const [cEmail, setCEmail] = useState('');
  const [cMsg,   setCMsg]   = useState('');

  const isAdmin = !!localStorage.getItem("admin_token");

  const logos = [
    { url: 'https://images.unsplash.com/photo-1557200134-90327ee9fafa?auto=format&fit=crop&q=80&w=300', label: 'Store' },
    { url: 'https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=300', label: 'Grocer' },
    { url: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&q=80&w=300', label: 'Office' },
  ];

  const fetchAds = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}/ads`)
      .then(r => r.json())
      .then(d => {
        setAds(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchAds();
  }, []);

  const handleAdSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !desc || !img || !link) { toast.error('Fill all fields.'); return; }
    try {
      const r = await fetch(`${API_BASE_URL}/ads`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
        body: JSON.stringify({ sponsorName: name, description: desc, image: img, link, type })
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success('Sponsor ad registered!');
      setName(''); setDesc(''); setImg(''); setLink(''); setType('card');
      setIsOpen(false);
      fetchAds();
    } catch (err: any) {
      toast.error(err.message || 'Failed to submit ad.');
    }
  };

  const handleDeleteAd = async (id: string) => {
    if (!confirm('Are you sure you want to remove this ad?')) return;
    try {
      const r = await fetch(`${API_BASE_URL}/ads/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        }
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success('Ad removed.');
      fetchAds();
    } catch (err: any) {
      toast.error(err.message || 'Failed to remove ad.');
    }
  };

  const handleContact = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const r = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: cName, email: cEmail, message: cMsg, subject: "Sponsorship Inquiry" }),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success('Message sent to GCAM office!');
      setCName(''); setCEmail(''); setCMsg('');
    } catch (err: any) {
      toast.error(err.message || 'Failed to send message.');
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Toaster position="top-center" />

      {/* Hero */}
      <div className="bg-gradient-to-br from-teal-800 via-teal-900 to-slate-900 px-4 py-16 text-white text-center">
        <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-2">Support Our Community</p>
        <h1 className="text-4xl md:text-5xl font-black mb-3">Sponsors & Advertisements</h1>
        <p className="text-teal-100 text-sm max-w-xl mx-auto">
          Support the local businesses that empower GCAM. Place your ad here and reach hundreds of families in Michigan.
        </p>
        {isAdmin && (
          <button onClick={() => setIsOpen(true)}
            className="mt-6 inline-flex items-center gap-2 bg-white text-teal-800 hover:bg-teal-50 px-6 py-3 rounded-xl text-sm font-bold shadow transition-colors">
            <Plus className="h-4 w-4" /> Place Your Ad
          </button>
        )}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 py-12 space-y-14">
        {/* Active Ads */}
        <div>
          <div className="flex items-center gap-2 mb-6">
            <Megaphone className="h-5 w-5 text-teal-500" />
            <h2 className="text-2xl font-black text-slate-900 dark:text-white">Active Advertisements</h2>
          </div>
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {[1, 2].map(i => <div key={i} className="h-44 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />)}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {ads.map(ad => (
                <div key={ad._id}
                  className="group flex flex-col sm:flex-row overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-lg transition-all duration-300">
                  <div className="sm:w-44 h-44 sm:h-auto shrink-0 overflow-hidden bg-slate-100">
                    <img src={ad.image} alt={ad.sponsorName} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  </div>
                  <div className="flex-1 p-5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <span className="text-[10px] font-bold uppercase tracking-wider text-teal-600 bg-teal-50 dark:bg-teal-950/20 px-2 py-0.5 rounded">{ad.type} Ad</span>
                      <h3 className="font-extrabold text-slate-900 dark:text-white group-hover:text-teal-600 transition-colors">{ad.sponsorName}</h3>
                      <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed line-clamp-3">{ad.description}</p>
                    </div>
                    <div className="pt-3 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between mt-3">
                      <a href={ad.link} target="_blank" rel="noreferrer"
                        className="flex items-center gap-1 text-xs font-bold text-teal-600 hover:underline">
                        Visit Sponsor <ExternalLink className="h-3 w-3" />
                      </a>
                      {isAdmin && (
                        <button onClick={() => handleDeleteAd(ad._id)}
                          className="flex items-center gap-1 text-[10px] font-bold text-rose-400 hover:text-rose-600 transition-colors">
                          <Trash2 className="h-3.5 w-3.5" /> Remove
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
          {!loading && ads.length === 0 && (
            <div className="text-center py-12 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
              <p className="text-slate-400 text-sm">No ads yet. Be the first sponsor!</p>
            </div>
          )}
        </div>

        {/* Contact Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-6">
            <div>
              <h2 className="text-2xl font-black text-slate-900 dark:text-white">Contact GCAM</h2>
              <p className="text-slate-500 dark:text-slate-400 text-sm mt-1">Have questions or want to partner with us?</p>
            </div>
            {[
              { icon: MapPin, color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-950/20', label: 'Address', val: 'Detroit Metropolitan Area, MI, United States' },
              { icon: Phone, color: 'text-teal-500', bg: 'bg-teal-50 dark:bg-teal-950/20', label: 'Phone', val: '+1 (313) 555-0198' },
              { icon: Mail, color: 'text-amber-500', bg: 'bg-amber-50 dark:bg-amber-950/20', label: 'Email', val: 'pronobroy3601@gmail.com' },
            ].map(i => {
              const Icon = i.icon;
              return (
                <div key={i.label} className="flex items-center gap-4">
                  <div className={`h-10 w-10 shrink-0 flex items-center justify-center rounded-xl ${i.bg}`}>
                    <Icon className={`h-5 w-5 ${i.color}`} />
                  </div>
                  <div>
                    <p className="text-[10px] text-slate-400 font-bold uppercase">{i.label}</p>
                    <p className="text-sm font-semibold text-slate-900 dark:text-white">{i.val}</p>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="md:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl p-8 shadow-sm">
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-5">Send a Message</h3>
            <form onSubmit={handleContact} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Your Name</label>
                  <input value={cName} onChange={e => setCName(e.target.value)} placeholder="Name" required
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Email</label>
                  <input type="email" value={cEmail} onChange={e => setCEmail(e.target.value)} placeholder="Email" required
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950" />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Message</label>
                <textarea rows={4} value={cMsg} onChange={e => setCMsg(e.target.value)} placeholder="Your inquiry…" required
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950" />
              </div>
              <button type="submit"
                className="rounded-xl bg-teal-600 hover:bg-teal-700 text-white px-6 py-2.5 text-xs font-bold shadow transition-colors">
                Send Message
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Ad Submission Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
          <div className="relative w-full max-w-md rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <button onClick={() => setIsOpen(false)} className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400">
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 mb-5">
              <Megaphone className="h-5 w-5 text-teal-600" />
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">Place an Advertisement</h3>
            </div>
            <form onSubmit={handleAdSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Business / Sponsor Name</label>
                <input value={name} onChange={e => setName(e.target.value)} placeholder="E.g., Cumilla Spices & Crafts" required
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Website URL</label>
                  <input type="url" value={link} onChange={e => setLink(e.target.value)} placeholder="https://…" required
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Ad Type</label>
                  <select value={type} onChange={e => setType(e.target.value as 'card'|'banner')}
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950">
                    <option value="card">Card Ad</option>
                    <option value="banner">Banner Ad</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Logo / Image URL</label>
                <input type="url" value={img} onChange={e => setImg(e.target.value)} placeholder="https://images.unsplash.com/…" required
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950" />
                <div className="flex gap-2 mt-2">
                  {logos.map(l => (
                    <button type="button" key={l.label} onClick={() => { setImg(l.url); toast.success(`${l.label} set!`); }}
                      className="text-[10px] bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 px-2 py-1 rounded-lg hover:border-teal-400 font-semibold">
                      {l.label}
                    </button>
                  ))}
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">Short Description</label>
                <textarea rows={2} value={desc} onChange={e => setDesc(e.target.value)} placeholder="Describe your business…" required
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950" />
              </div>
              <div className="flex gap-3 pt-2">
                <button type="button" onClick={() => setIsOpen(false)}
                  className="w-1/2 rounded-xl border border-slate-200 dark:border-slate-700 py-2.5 text-xs font-bold text-slate-500 dark:text-slate-300">Cancel</button>
                <button type="submit"
                  className="w-1/2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white py-2.5 text-xs font-bold shadow transition-colors">
                  Register Ad
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Sponsors;
