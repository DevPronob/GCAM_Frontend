import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config";
import toast, { Toaster } from "react-hot-toast";

interface Event {
  _id: string;
  title: string;
  date: string;
  time: string;
  location: string;
  description: string;
  image: string;
  category: string;
}

const Membership = () => {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    tier: "Individual - $50/Year",
    ancestralNote: "",
    agreeTerms: false,
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const response = await fetch(`${API_BASE_URL}/events`);
      const data = await response.json();
      const upcoming = (data.data || [])
        .sort((a: Event, b: Event) => new Date(a.date).getTime() - new Date(b.date).getTime())
        .slice(0, 2);
      setEvents(upcoming);
    } catch (error) {
      console.error("Failed to fetch events:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value, type } = e.target as any;
    if (type === "checkbox") {
      setFormData({
        ...formData,
        [name]: (e.target as HTMLInputElement).checked,
      });
    } else {
      setFormData({
        ...formData,
        [name]: value,
      });
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.phone) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (!formData.agreeTerms) {
      toast.error("Please agree to the terms and conditions");
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: `Phone: ${formData.phone}\nMembership Tier: ${formData.tier}\nAncestral Connection: ${formData.ancestralNote}`,
          subject: "Membership Application",
        }),
      });

      const data = await response.json();
      if (data.success) {
        toast.success("✅ Application submitted successfully! We'll contact you soon.");
        setFormData({
          name: "",
          email: "",
          phone: "",
          tier: "Individual - $50/Year",
          ancestralNote: "",
          agreeTerms: false,
        });
      } else {
        toast.error(data.message || "Failed to submit application");
      }
    } catch (error) {
      toast.error("Error submitting application. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-800 min-h-screen font-sans">
      <Toaster position="top-center" />

      {/* HERO SECTION */}
      <section className="relative min-h-[460px] md:h-[550px] flex items-center justify-center overflow-hidden pt-16 pb-28 md:pt-20 md:pb-36">
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuCeFmVECHc3a_lbo37Xvi4_c40dvJMM1GJFAjgu62ibESBXM9TONuQDgocXfemMt5pnmaSdhh5zFm5eJKeo_cxT4nWaInGbwBVdPYTK_la4b9yKWI-7W8i7pfUW6-XaH2lhyfp_8UfrcrCuC93brvrUDG_BspNgedpdaLfqraFy7JRctAhwXiPtUsioDFgAT1xeUdN7XVKHEsgRV1_IUqBc-6EfqWobrDugfZllbNItn4ZQ3rJyxKSpV-z3B2IKIgHihyK1P8rtsGo"
          alt="Membership Hero"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-emerald-950/85 via-emerald-900/65 to-slate-50/90" />

        <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
          <span className="inline-block bg-teal-500/20 text-teal-100 border border-teal-400/30 px-4 py-1.5 md:px-5 md:py-2 rounded-full text-xs md:text-sm font-semibold mb-6 backdrop-blur-sm">
            Greater Cumilla Association of Michigan
          </span>

          <h1 className="text-4xl md:text-6xl font-extrabold text-white leading-tight tracking-tight">
            Strength in Community
          </h1>

          <p className="mt-6 text-base md:text-xl leading-relaxed text-slate-200 max-w-2xl mx-auto">
            Join the Greater Cumilla Association of Michigan. Preserve our heritage, empower our future.
          </p>
        </div>
      </section>

      {/* MAIN CONTENT */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 -mt-16 md:-mt-24 relative z-20 pb-20">
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* LEFT COLUMN: Eligibility & Form */}
          <div className="lg:col-span-8 space-y-8">
            {/* MEMBERSHIP ELIGIBILITY */}
            <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 md:p-8">
                <h2 className="text-2xl md:text-3xl font-bold text-emerald-900 mb-6 md:mb-8">Membership Eligibility</h2>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="flex gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-5 hover:shadow-md transition">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-teal-100 flex items-center justify-center text-xl">📍</div>
                    <div>
                      <h3 className="text-lg font-bold text-emerald-900 mb-1">Michigan Resident</h3>
                      <p className="text-slate-600 text-sm">Must be a legal resident of the State of Michigan.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-5 hover:shadow-md transition">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-teal-100 flex items-center justify-center text-xl">🏛️</div>
                    <div>
                      <h3 className="text-lg font-bold text-emerald-900 mb-1">Ancestral Roots</h3>
                      <p className="text-slate-600 text-sm">Connection to the Greater Cumilla region of Bangladesh.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-5 hover:shadow-md transition">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-teal-100 flex items-center justify-center text-xl">✓</div>
                    <div>
                      <h3 className="text-lg font-bold text-emerald-900 mb-1">Ethical Standard</h3>
                      <p className="text-slate-600 text-sm">Commitment to GCAM values and bylaws.</p>
                    </div>
                  </div>

                  <div className="flex gap-4 rounded-2xl bg-slate-50 border border-slate-200 p-5 hover:shadow-md transition">
                    <div className="w-12 h-12 shrink-0 rounded-xl bg-teal-100 flex items-center justify-center text-xl">👥</div>
                    <div>
                      <h3 className="text-lg font-bold text-emerald-900 mb-1">Age Requirement</h3>
                      <p className="text-slate-600 text-sm">Primary members must be 18 years or older.</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* MEMBERSHIP FORM */}
            <section className="bg-white rounded-3xl shadow-sm border border-slate-200 overflow-hidden">
              <div className="p-6 md:p-8 border-b border-slate-100">
                <h2 className="text-2xl md:text-3xl font-bold text-emerald-900">Membership Application</h2>
                <p className="text-slate-600 mt-2">Complete the form below to start your membership journey.</p>
              </div>

              <form onSubmit={handleSubmit} className="p-6 md:p-8 space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-emerald-900">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder="First and Last Name"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-emerald-900">Email Address *</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="you@example.com"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-none"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-emerald-900">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="(555) 123-4567"
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-none"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="block text-sm font-semibold text-emerald-900">Membership Tier</label>
                    <select
                      name="tier"
                      value={formData.tier}
                      onChange={handleInputChange}
                      className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-none"
                    >
                      <option>Individual - $50/Year</option>
                      <option>Family - $120/Year</option>
                      <option>Student - $25/Year</option>
                      <option>Life Member - $500</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-sm font-semibold text-emerald-900">Ancestral Connection</label>
                  <textarea
                    name="ancestralNote"
                    value={formData.ancestralNote}
                    onChange={handleInputChange}
                    placeholder="Tell us about your connection to Cumilla..."
                    rows={3}
                    className="w-full px-4 py-2.5 rounded-lg border border-slate-200 focus:border-teal-500 focus:ring-2 focus:ring-teal-100 transition outline-none"
                  />
                </div>

                <div className="flex items-start gap-3 p-4 bg-slate-50 rounded-lg border border-slate-100">
                  <input
                    type="checkbox"
                    name="agreeTerms"
                    id="terms"
                    checked={formData.agreeTerms}
                    onChange={handleInputChange}
                    className="w-4 h-4 mt-1 text-teal-600 rounded border-slate-300 focus:ring-teal-500 cursor-pointer"
                  />
                  <label htmlFor="terms" className="text-sm text-slate-700 cursor-pointer">
                    I agree to the <a href="#" className="text-teal-600 underline font-semibold">Terms & Conditions</a> and confirm that the information provided is accurate.
                  </label>
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full bg-emerald-900 hover:bg-emerald-800 disabled:bg-slate-400 text-white font-bold py-4 rounded-xl shadow-md transition cursor-pointer"
                >
                  {submitting ? "Submitting..." : "Submit Application"}
                </button>
              </form>
            </section>

            {/* UPCOMING COMMUNITY EVENTS */}
            <section className="space-y-6">
              <div>
                <h2 className="text-2xl md:text-3xl font-bold text-emerald-900 mb-2">Upcoming Community Events</h2>
                <p className="text-slate-600 text-sm">Join us for cultural celebrations and community gatherings.</p>
              </div>

              {loading ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {[1, 2].map((i) => (
                    <div key={i} className="bg-white rounded-2xl border border-slate-200 h-80 animate-pulse" />
                  ))}
                </div>
              ) : events.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {events.map((event) => (
                    <article key={event._id} className="bg-white rounded-2xl border border-slate-200 overflow-hidden hover:shadow-lg transition">
                      <div className="h-48 bg-slate-200 relative overflow-hidden">
                        <img
                          src={event.image || "https://via.placeholder.com/400x300"}
                          alt={event.title}
                          className="w-full h-full object-cover group-hover:scale-105 transition"
                        />
                        <div className="absolute top-4 left-4 px-3 py-1 bg-teal-600 text-white text-xs font-bold rounded-full">
                          {event.category || "Event"}
                        </div>
                      </div>
                      <div className="p-5 flex flex-col flex-1">
                        <div className="text-teal-600 font-semibold text-xs mb-2">
                          📅 {new Date(event.date).toLocaleDateString()}
                        </div>
                        <h3 className="text-lg font-bold text-emerald-900 mb-2 leading-snug">
                          {event.title}
                        </h3>
                        <p className="text-slate-600 text-xs leading-relaxed mb-4 flex-1">
                          {event.description}
                        </p>
                        <div className="border-t border-slate-100 pt-3 flex justify-between text-[11px] text-slate-500 font-medium">
                          <span>📍 {event.location}</span>
                          <span>🕕 {event.time}</span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="text-center py-12 text-slate-600">No upcoming events at the moment.</div>
              )}
            </section>
          </div>

          {/* RIGHT COLUMN: Sidebar (Pricing, Info, Volunteer, Events) */}
          <aside className="lg:col-span-4 space-y-8 lg:sticky lg:top-6">
            {/* FEE STRUCTURE */}
            <section className="bg-emerald-950 text-white rounded-3xl p-6 md:p-8 shadow-lg">
              <h2 className="text-2xl md:text-3xl font-bold mb-2">Fee Structure</h2>
              <p className="text-emerald-200 text-sm mb-6 leading-relaxed">Annual contributions sustain our community initiatives.</p>

              <div className="space-y-4">
                <div className="flex justify-between items-center border-b border-emerald-800/60 pb-3">
                  <div>
                    <h3 className="font-bold text-base">Individual</h3>
                    <p className="text-xs text-emerald-300">Per Year</p>
                  </div>
                  <strong className="text-2xl font-extrabold">$50</strong>
                </div>

                <div className="flex justify-between items-center border-b border-emerald-800/60 pb-3">
                  <div>
                    <h3 className="font-bold text-base">Family</h3>
                    <p className="text-xs text-emerald-300">Up to 4 Members</p>
                  </div>
                  <strong className="text-2xl font-extrabold">$120</strong>
                </div>

                <div className="flex justify-between items-center border-b border-emerald-800/60 pb-3">
                  <div>
                    <h3 className="font-bold text-base">Student</h3>
                    <p className="text-xs text-emerald-300">With valid ID</p>
                  </div>
                  <strong className="text-2xl font-extrabold">$25</strong>
                </div>

                <div className="bg-emerald-900 rounded-xl p-4 flex justify-between items-center border border-emerald-800">
                  <div>
                    <h3 className="font-bold text-base text-orange-300">Life Member</h3>
                    <p className="text-xs text-emerald-300">One time contribution</p>
                  </div>
                  <strong className="text-2xl font-extrabold text-orange-300">$500</strong>
                </div>
              </div>

              <button className="mt-6 w-full bg-teal-400 hover:bg-teal-500 text-emerald-950 py-3.5 rounded-xl font-bold shadow-md transition cursor-pointer">
                Join Now
              </button>
            </section>

            {/* WHY JOIN US */}
            <section className="bg-white rounded-3xl border border-slate-200 p-6 md:p-8 shadow-sm">
              <h3 className="text-xl font-bold text-emerald-900 mb-4">Why Join Us?</h3>
              <ul className="space-y-3 text-slate-600 text-sm font-medium">
                <li className="flex items-center gap-2.5">
                  <span className="text-teal-600 text-lg">✓</span> Early access to event tickets
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-teal-600 text-lg">✓</span> Digital community directory
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-teal-600 text-lg">✓</span> Voting rights in board elections
                </li>
                <li className="flex items-center gap-2.5">
                  <span className="text-teal-600 text-lg">✓</span> Community business discounts
                </li>
              </ul>
            </section>

            {/* VOLUNTEER SECTION */}
            <section className="relative rounded-3xl overflow-hidden h-72 shadow-md group">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDR4HIkSfIHwrOUB15xBoFAN8T3-nKCWqjqMElcbMK_0r4Mph6fL5fIUnAAVwB64QF6gluVd_4nrhhMN9F0sWQv4aP17xobCWxWj6rVCLO3d0aAkiDB5zlCqSnGy90UxC2tvh49icl5TqlLM6k70gcKM3TTaETWngfBWoGNeBDmM3fesGacn5fJgATPbe53bgDWQBqL__pPSZaM4YPb-1FjVX2zaBNkH0eVuc8pw-4A8xAKsDpwRDM7AWo37gUubHs0MTjA3-WMXrs"
                alt="Volunteer"
                className="w-full h-full object-cover group-hover:scale-105 transition duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent flex flex-col justify-end p-6">
                <h3 className="text-white text-xl font-bold">Volunteer With Us</h3>
                <p className="text-white/80 text-xs mt-2 mb-4">Help organize events and strengthen our community.</p>
                <button className="bg-white text-emerald-900 px-4 py-2 rounded-lg font-bold text-sm w-fit hover:bg-slate-100 transition">
                  Get Involved
                </button>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default Membership;
