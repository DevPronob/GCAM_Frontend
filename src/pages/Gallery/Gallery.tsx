import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config";
import toast, { Toaster } from "react-hot-toast";

export default function GCAMPortal() {
  const [categories, setCategories] = useState<any[]>([]);
  const [galleries, setGalleries] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeFilter, setActiveFilter] = useState("All Media");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "General Inquiry",
    message: "",
  });

  const fetchData = async () => {
    setLoading(true);
    try {
      const [catRes, galRes] = await Promise.all([
        fetch(`${API_BASE_URL}/gallery/categories`),
        fetch(`${API_BASE_URL}/gallery`),
      ]);
      const catData = await catRes.json();
      const galData = await galRes.json();
      setCategories(catData.data || []);
      setGalleries(galData.data || []);
    } catch {
      toast.error("Failed to load gallery items.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // Process galleries into individual image items for Bento Grid
  const allImages = galleries.flatMap((g) => {
    const catName = g.categoryId?.name || "General";
    return (g.imageUrls || []).map((url: string, index: number) => ({
      id: `${g._id}-${index}`,
      title: `${catName} Moment`,
      tag: catName,
      type: "image",
      src: url,
      // Fixed: Base sizes based on position to create a natural, repeatable layout flow
      gridClass:
        index % 5 === 0
          ? "md:col-span-2 md:row-span-2 min-h-[400px]"
          : index % 5 === 3
            ? "md:col-span-2 min-h-[200px]"
            : "md:col-span-1 min-h-[200px]",
    }));
  });

  // Filter functionality
  const filteredMedia =
    activeFilter === "All Media"
      ? allImages
      : allImages.filter((item) => item.tag === activeFilter);

  // Lightbox navigation
  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((prev) => (prev! + 1) % filteredMedia.length);
    }
  };
  const prevMedia = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex(
        (prev) => (prev! - 1 + filteredMedia.length) % filteredMedia.length,
      );
    }
  };

  const handleFormSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const r = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success(
        `Thank you ${formData.name}, your message has been sent successfully.`,
      );
      setFormData({
        name: "",
        email: "",
        subject: "General Inquiry",
        message: "",
      });
    } catch (err: any) {
      toast.error(err.message || "Failed to send message. Please try again.");
    }
  };

  return (
    <div className="bg-[#faf8ff] text-[#131b2e] min-h-screen font-sans selection:bg-[#89f5e7] selection:text-[#00201d]">
      <Toaster position="top-center" />

      <main className="max-w-7xl mx-auto px-6 py-12 md:py-20 space-y-24">
        {/* Page Title */}
        <section className="text-center space-y-4 max-w-2xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-[#003527] tracking-tight">
            Moments &amp; Connections
          </h1>
          <p className="text-lg text-[#707974] leading-relaxed">
            Explore the visual history of the Greater Cumilla Association of
            Michigan and get in touch with our leadership team.
          </p>
        </section>

        {/* Gallery Section */}
        <section className="space-y-8" id="gallery">
          <div className="flex flex-col md:flex-row justify-between items-end gap-6">
            <div className="space-y-2">
              <h2 className="text-3xl font-bold text-[#131b2e]">
                Media Gallery
              </h2>
              <p className="text-[#707974]">
                Relive the cultural festivals, youth meetings, and community
                gatherings.
              </p>
            </div>

            {/* Smooth Dynamic Filters */}
            <div className="flex flex-wrap gap-2">
              {["All Media", ...categories.map((c) => c.name)].map(
                (category) => (
                  <button
                    key={category}
                    onClick={() => setActiveFilter(category)}
                    className={`px-5 py-2 rounded-full text-sm font-semibold shadow-sm transition-all duration-300 hover:scale-105 active:scale-95 ${
                      activeFilter === category
                        ? "bg-[#86f2e4] text-[#006f66]"
                        : "bg-[#e2e7ff] text-[#404944] hover:bg-[#86f2e4] hover:text-[#006f66]"
                    }`}
                  >
                    {category}
                  </button>
                ),
              )}
            </div>
          </div>

          {/* Bento Grid Gallery */}
          {loading ? (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[250px]">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className="bg-slate-200 animate-pulse rounded-2xl w-full h-full"
                />
              ))}
            </div>
          ) : filteredMedia.length === 0 ? (
            <div className="text-center py-20 bg-white border-2 border-dashed border-slate-200 rounded-3xl">
              <p className="text-slate-400 text-sm">
                No photos uploaded to this category yet.
              </p>
            </div>
          ) : (
            /* Fixed: Removed fixed container height and explicit grid-rows to let content flow down cleanly */
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 auto-rows-[200px] transition-all duration-500">
              {filteredMedia.map((item, index) => (
                <div
                  key={item.id}
                  onClick={() => openLightbox(index)}
                  className={`${item.gridClass} group relative overflow-hidden rounded-2xl bg-slate-200 cursor-pointer shadow-sm border border-slate-100`}
                >
                  <img
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    alt={item.title}
                    src={item.src}
                  />

                  {/* Visual Eye Hover Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                    <div className="w-14 h-14 bg-white rounded-full flex items-center justify-center text-slate-900 shadow-xl transform scale-75 group-hover:scale-100 transition-transform duration-300">
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                        strokeWidth={2}
                        stroke="currentColor"
                        className="w-6 h-6"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
                        />
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0 Z"
                        />
                      </svg>
                    </div>
                  </div>

                  {/* Info Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-90 group-hover:opacity-100 transition-opacity flex flex-col justify-end p-6 pointer-events-none">
                    <span className="text-white font-semibold text-lg drop-shadow-sm">
                      {item.title}
                    </span>
                    <span className="text-[#86f2e4] text-xs font-bold uppercase tracking-wider mt-1">
                      {item.tag}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* Contact & Donation Grid */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Form Card */}
          <div className="lg:col-span-2 bg-white/80 backdrop-blur-md border border-slate-200 rounded-3xl p-8 md:p-10 shadow-sm space-y-8">
            <div className="space-y-2">
              <h3 className="text-2xl font-bold text-[#003527]">
                Get in Touch
              </h3>
              <p className="text-[#707974]">
                Have questions about membership or events? Send us a message.
              </p>
            </div>

            <form onSubmit={handleFormSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#404944]">
                    Full Name
                  </label>
                  <input
                    className="w-full bg-white border border-[#bfc9c3] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#86f2e4]/40 focus:border-[#006a61] transition-all"
                    placeholder="John Doe"
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-[#404944]">
                    Email Address
                  </label>
                  <input
                    className="w-full bg-white border border-[#bfc9c3] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#86f2e4]/40 focus:border-[#006a61] transition-all"
                    placeholder="john@example.com"
                    type="email"
                    required
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#404944]">
                  Subject
                </label>
                <select
                  className="w-full bg-white border border-[#bfc9c3] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#86f2e4]/40 focus:border-[#006a61] transition-all"
                  value={formData.subject}
                  onChange={(e) =>
                    setFormData({ ...formData, subject: e.target.value })
                  }
                >
                  <option>General Inquiry</option>
                  <option>Event Participation</option>
                  <option>Sponsorship</option>
                  <option>Volunteering</option>
                </select>
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-[#404944]">
                  Message
                </label>
                <textarea
                  className="w-full bg-white border border-[#bfc9c3] rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-[#86f2e4]/40 focus:border-[#006a61] transition-all"
                  placeholder="How can we help you today?"
                  rows={4}
                  required
                  value={formData.message}
                  onChange={(e) =>
                    setFormData({ ...formData, message: e.target.value })
                  }
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full md:w-auto bg-[#003527] text-white px-10 py-4 rounded-xl font-bold transition-all hover:shadow-lg active:scale-95 flex items-center justify-center gap-2"
              >
                Send Message
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                  strokeWidth={2}
                  stroke="currentColor"
                  className="w-4 h-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M6 12 3.269 3.125A59.769 59.769 0 0 1 21.485 12 59.768 59.768 0 0 1 3.27 20.875L5.999 12Zm0 0h7.5"
                  />
                </svg>
              </button>
            </form>
          </div>

          {/* Sidebar Info & Donation */}
          <div className="space-y-8">
            {/* Donation Card */}
            <div className="bg-[#064e3b] text-white rounded-3xl p-8 space-y-6 shadow-md relative overflow-hidden">
              <div className="absolute -top-12 -right-12 w-32 h-32 bg-teal-400/10 rounded-full blur-3xl"></div>
              <div className="space-y-2">
                <h3 className="text-2xl font-bold text-[#b0f0d6]">
                  Secure Donation
                </h3>
                <p className="text-white/80 text-sm">
                  Your contributions support our Heritage Language School and
                  Emergency Community Relief Fund.
                </p>
              </div>
              <div className="space-y-4">
                <div className="flex items-center gap-4 bg-white/10 p-3 rounded-xl border border-white/10">
                  <span className="text-emerald-300 font-semibold text-xs">
                    ✓ Verified
                  </span>
                  <span className="text-xs font-semibold">
                    Tax-Deductible (510c3) Status
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <button className="bg-white/20 hover:bg-white/30 py-2 rounded-lg font-bold transition-colors">
                    $25
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 py-2 rounded-lg font-bold transition-colors">
                    $50
                  </button>
                  <button className="bg-white/20 hover:bg-white/30 py-2 rounded-lg font-bold transition-colors">
                    $100
                  </button>
                </div>
              </div>
              <button className="w-full bg-[#86f2e4] text-[#006f66] py-4 rounded-xl font-bold transition-all hover:scale-[1.02] active:scale-95">
                Support Our Mission
              </button>
            </div>

            {/* Contact Info Card */}
            <div className="bg-white border border-slate-200 rounded-3xl p-8 space-y-6 shadow-sm">
              <h3 className="text-xs font-bold text-[#707974] uppercase tracking-widest">
                Connect with us
              </h3>
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-[#006a61]">
                    <span className="text-sm font-bold">@</span>
                  </div>
                  <span className="text-sm font-semibold truncate">
                    pronobroy3601@gmail.com
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-[#006a61]">
                    <span className="text-sm font-bold">#</span>
                  </div>
                  <span className="text-sm font-semibold">
                    +1 (313) 555-0198
                  </span>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-teal-50 flex items-center justify-center text-[#006a61]">
                    <span className="text-sm font-bold">📍</span>
                  </div>
                  <span className="text-sm font-semibold">
                    Detroit Metropolitan Area, MI
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Lightbox Modal */}
      {lightboxIndex !== null && filteredMedia[lightboxIndex] && (
        <div
          className="fixed inset-0 bg-[#1e1e1ec7] backdrop-blur-md z-50 flex flex-col justify-between items-center py-6 px-4 select-none"
          onClick={closeLightbox}
        >
          <div className="w-full max-w-7xl flex justify-between items-center text-white">
            <span className="text-lg font-bold tracking-wide pl-2">
              {filteredMedia[lightboxIndex].title}
            </span>
            <button
              onClick={closeLightbox}
              className="p-2 text-white/80 hover:text-white transition-colors transform hover:scale-110 active:scale-95 duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={2.5}
                stroke="currentColor"
                className="w-7 h-7"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M6 18 18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>

          <div className="relative w-full max-w-5xl flex items-center justify-center grow my-4 px-12">
            <button
              onClick={prevMedia}
              className="absolute left-0 p-3 text-white/60 hover:text-white transition-all bg-black/10 hover:bg-black/30 rounded-full"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={3}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M15.75 19.5 8.25 12l7.5-7.5"
                />
              </svg>
            </button>

            <img
              src={filteredMedia[lightboxIndex].src}
              alt={filteredMedia[lightboxIndex].title}
              className="max-h-[75vh] max-w-full object-contain rounded-lg shadow-2xl transition-all duration-300"
              onClick={(e) => e.stopPropagation()}
            />

            <button
              onClick={nextMedia}
              className="absolute right-0 p-3 text-white/60 hover:text-white transition-all bg-black/10 hover:bg-black/30 rounded-full"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth={3}
                stroke="currentColor"
                className="w-6 h-6"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </button>
          </div>

          <div className="text-white/70 text-sm tracking-widest font-medium">
            {lightboxIndex + 1} / {filteredMedia.length}
          </div>
        </div>
      )}
    </div>
  );
}
