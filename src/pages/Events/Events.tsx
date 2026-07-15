import React, { useState, useEffect } from "react";
import { API_BASE_URL } from "../../config";
import { Calendar, Clock, MapPin, Plus, X, Trash2 } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";

const Events: React.FC = () => {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [isOpen, setIsOpen] = useState(false);
  const [title, setTitle] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [loc, setLoc] = useState("");
  const [desc, setDesc] = useState("");
  const [img, setImg] = useState("");

  const isAdmin = !!localStorage.getItem("admin_token");
  const preset =
    "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&q=80&w=600";

  const fetchEvents = () => {
    setLoading(true);
    fetch(`${API_BASE_URL}/events`)
      .then((r) => r.json())
      .then((d) => {
        setEvents(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  };

  useEffect(() => {
    fetchEvents();
  }, []);

  const handleAdd = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !date || !time || !loc || !desc || !img) {
      toast.error("Fill in all fields.");
      return;
    }
    try {
      const r = await fetch(`${API_BASE_URL}/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
        },
        body: JSON.stringify({
          title,
          date,
          time,
          location: loc,
          description: desc,
          image: img,
        }),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Event scheduled!");
      setTitle("");
      setDate("");
      setTime("");
      setLoc("");
      setDesc("");
      setImg("");
      setIsOpen(false);
      fetchEvents();
    } catch (err: any) {
      toast.error(err.message || "Failed to schedule event");
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to remove this event?")) return;
    try {
      const r = await fetch(`${API_BASE_URL}/events/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `${localStorage.getItem("admin_token")}`,
        },
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Event removed.");
      fetchEvents();
    } catch (err: any) {
      toast.error(err.message || "Failed to delete event");
    }
  };

  const sorted = [...events].sort(
    (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
  );
  const fmtDate = (d: string) =>
    new Date(d).toLocaleDateString("en-US", {
      weekday: "long",
      month: "long",
      day: "numeric",
      year: "numeric",
    });

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Toaster position="top-center" />

      {/* Hero */}
      <div className="bg-gradient-to-br from-emerald-800 via-emerald-950 to-slate-900 px-4 py-16 text-white text-center">
        <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-2">
          Song·sal — Community
        </p>
        <h1 className="text-4xl md:text-5xl font-black mb-3">
          Upcoming Events
        </h1>
        <p className="text-teal-100 text-sm max-w-xl mx-auto">
          Stay connected — cultural festivals, sports days, language classes,
          and more.
        </p>
        {isAdmin && (
          <button
            onClick={() => setIsOpen(true)}
            className="mt-6 inline-flex items-center gap-2 bg-white text-emerald-800 hover:bg-emerald-50 px-6 py-3 rounded-xl text-sm font-bold shadow transition-colors"
          >
            <Plus className="h-4 w-4" /> Add New Event
          </button>
        )}
      </div>

      <div className="mx-auto max-w-5xl px-4 sm:px-6 py-10 space-y-6">
        {loading
          ? [1, 2].map((i) => (
              <div
                key={i}
                className="h-48 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse"
              />
            ))
          : sorted.map((ev) => (
              <div
                key={ev._id}
                className="group flex flex-col md:flex-row overflow-hidden rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all duration-300"
              >
                {/* Image */}
                <div className="relative md:w-64 h-52 md:h-auto shrink-0 overflow-hidden bg-slate-100">
                  <img
                    src={ev.image}
                    alt={ev.title}
                    className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  {/* Date badge */}
                  <div className="absolute top-4 left-4 bg-white/95 dark:bg-slate-900/95 rounded-xl px-3 py-2 text-center shadow-md min-w-[56px] backdrop-blur-sm">
                    <span className="block text-[10px] font-bold uppercase text-teal-600">
                      {new Date(ev.date).toLocaleString("default", {
                        month: "short",
                      })}
                    </span>
                    <span className="block text-2xl font-black text-slate-900 dark:text-white leading-none">
                      {new Date(ev.date).getDate()}
                    </span>
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-6 flex flex-col justify-between">
                  <div className="space-y-3">
                    <h3 className="text-xl font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-600 transition-colors">
                      {ev.title}
                    </h3>
                    <div className="flex flex-wrap gap-4 text-xs text-slate-500 dark:text-slate-400">
                      <span className="flex items-center gap-1.5">
                        <Calendar className="h-3.5 w-3.5 text-teal-500" />
                        {fmtDate(ev.date)}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <Clock className="h-3.5 w-3.5 text-teal-500" />
                        {ev.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin className="h-3.5 w-3.5 text-rose-500 shrink-0" />
                        {ev.location}
                      </span>
                    </div>
                    <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                      {ev.description}
                    </p>
                  </div>
                  <div className="pt-4 mt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-emerald-800 bg-emerald-50 dark:bg-emerald-950/20 px-3 py-1 rounded-full">
                      GCAM Event
                    </span>
                    {isAdmin && (
                      <button
                        onClick={() => handleDelete(ev._id)}
                        className="flex items-center gap-1 text-[10px] font-bold text-rose-500 hover:text-rose-700 transition-colors"
                      >
                        <Trash2 className="h-3.5 w-3.5" /> Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))}

        {!loading && events.length === 0 && (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <Calendar className="mx-auto h-10 w-10 text-slate-300 mb-3" />
            <p className="text-slate-400 text-sm">No events scheduled yet.</p>
          </div>
        )}
      </div>

      {/* Add Event Modal */}
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50 backdrop-blur-sm">
          <div className="relative w-full max-w-lg rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setIsOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-400"
            >
              <X className="h-5 w-5" />
            </button>
            <div className="flex items-center gap-2 mb-5">
              <Calendar className="h-5 w-5 text-emerald-500" />
              <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                Schedule Community Event
              </h3>
            </div>
            <form onSubmit={handleAdd} className="space-y-3">
              {[
                {
                  label: "Event Title",
                  val: title,
                  set: setTitle,
                  ph: "E.g., Wangala Festival 2026",
                },
                {
                  label: "Time",
                  val: time,
                  set: setTime,
                  ph: "E.g., 2:00 PM – 6:00 PM",
                },
                {
                  label: "Location",
                  val: loc,
                  set: setLoc,
                  ph: "E.g., Rock Creek Park, MD",
                },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                    {f.label}
                  </label>
                  <input
                    value={f.val}
                    onChange={(e) => f.set(e.target.value)}
                    placeholder={f.ph}
                    required
                    className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                  required
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                  Event Image URL
                </label>
                <input
                  type="url"
                  value={img}
                  onChange={(e) => setImg(e.target.value)}
                  placeholder="https://images.unsplash.com/…"
                  required
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950"
                />
                <button
                  type="button"
                  onClick={() => {
                    setImg(preset);
                    toast.success("Preset image set!");
                  }}
                  className="mt-1 text-[10px] font-bold text-emerald-600 hover:underline"
                >
                  Use preset image
                </button>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-400 uppercase mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={desc}
                  onChange={(e) => setDesc(e.target.value)}
                  placeholder="Describe this event…"
                  required
                  className="w-full text-xs p-2.5 rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-1 focus:ring-teal-400 bg-slate-50 dark:bg-slate-950"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  className="w-1/2 rounded-xl border border-slate-200 dark:border-slate-700 py-2.5 text-xs font-bold text-slate-500 dark:text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white py-2.5 text-xs font-bold shadow transition-colors"
                >
                  Schedule Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
