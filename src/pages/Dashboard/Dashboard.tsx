import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config";
import toast, { Toaster } from "react-hot-toast";
import {
  LayoutDashboard,
  Users,
  Calendar,
  Megaphone,
  Image,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  X,
  Upload,
  ChevronRight,
  Menu,
  BarChart3,
} from "lucide-react";

// ---------- helpers ----------
const authHeaders = () => ({
  "Content-Type": "application/json",
  Authorization: `Bearer ${localStorage.getItem("admin_token")}`,
});

// ============================================================
//  SECTION: Members
// ============================================================
function MembersManager() {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    role: "General",
    bio: "",
    image: "",
    chapter: "Michigan Chapter",
    tag: "",
  });

  const fetch_ = async () => {
    setLoading(true);
    try {
      const r = await fetch(`${API_BASE_URL}/members`);
      const d = await r.json();
      setMembers(d.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch_();
  }, []);

  const openAdd = () => {
    setEditItem(null);
    setForm({
      name: "",
      phone: "",
      email: "",
      role: "General",
      bio: "",
      image: "",
      chapter: "Michigan Chapter",
      tag: "",
    });
    setModalOpen(true);
  };
  const openEdit = (m: any) => {
    setEditItem(m);
    setForm({
      name: m.name,
      phone: m.phone,
      email: m.email,
      role: m.role,
      bio: m.bio,
      image: m.image,
      chapter: m.chapter,
      tag: m.tag,
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.name || !form.phone || !form.email) {
      toast.error("Name, phone & email required");
      return;
    }
    try {
      const method = editItem ? "PUT" : "POST";
      const url = editItem
        ? `${API_BASE_URL}/members/${editItem._id}`
        : `${API_BASE_URL}/members`;
      const r = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(form),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success(editItem ? "Member updated!" : "Member added!");
      setModalOpen(false);
      fetch_();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this member?")) return;
    try {
      const r = await fetch(`${API_BASE_URL}/members/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Member deleted!");
      fetch_();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const roleColors: Record<string, string> = {
    Executive: "bg-rose-100 text-rose-700",
    Advisory: "bg-amber-100 text-amber-700",
    General: "bg-teal-100 text-teal-700",
    Volunteer: "bg-violet-100 text-violet-700",
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-emerald-900">
            Member Directory
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {members.length} members registered
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-emerald-800 hover:bg-emerald-900 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md"
        >
          <Plus className="h-4 w-4" /> Add Member
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="h-40 rounded-2xl bg-slate-100 animate-pulse"
            />
          ))}
        </div>
      ) : members.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-2xl">
          <Users className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400">No members yet. Add the first one!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {members.map((m) => (
            <div
              key={m._id}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md transition-all"
            >
              <div className="flex items-center gap-3 mb-3">
                <img
                  src={
                    m.image ||
                    "https://ui-avatars.com/api/?name=" +
                      encodeURIComponent(m.name) +
                      "&background=064e3b&color=fff"
                  }
                  alt={m.name}
                  className="h-14 w-14 rounded-xl object-cover border border-slate-100"
                />
                <div className="flex-1 min-w-0">
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${roleColors[m.role] || "bg-slate-100 text-slate-600"}`}
                  >
                    {m.role}
                  </span>
                  <h3 className="font-bold text-slate-900 truncate mt-0.5">
                    {m.name}
                  </h3>
                  <p className="text-xs text-slate-500 truncate">{m.phone}</p>
                </div>
              </div>
              <p className="text-xs text-slate-500 line-clamp-2 mb-3">
                {m.bio}
              </p>
              <div className="flex gap-2 pt-2 border-t border-slate-100">
                <button
                  onClick={() => openEdit(m)}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:bg-slate-50 transition-colors"
                >
                  <Edit3 className="h-3.5 w-3.5" /> Edit
                </button>
                <button
                  onClick={() => handleDelete(m._id)}
                  className="flex-1 flex items-center justify-center gap-1 py-1.5 rounded-lg border border-rose-100 text-xs font-bold text-rose-600 hover:bg-rose-50 transition-colors"
                >
                  <Trash2 className="h-3.5 w-3.5" /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-xl font-bold text-emerald-900 mb-5">
              {editItem ? "Edit Member" : "Add New Member"}
            </h3>
            <div className="space-y-3">
              {[
                {
                  label: "Full Name",
                  key: "name",
                  placeholder: "Dr. Mohammed Rahman",
                },
                {
                  label: "Phone",
                  key: "phone",
                  placeholder: "+1 (313) 555-0100",
                },
                {
                  label: "Email",
                  key: "email",
                  placeholder: "member@gcam.org",
                },
                {
                  label: "Chapter",
                  key: "chapter",
                  placeholder: "Detroit Chapter",
                },
                { label: "Tag", key: "tag", placeholder: "Ex-Exec Board" },
                {
                  label: "Image URL",
                  key: "image",
                  placeholder: "https://... (leave blank for auto-avatar)",
                },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    {f.label}
                  </label>
                  <input
                    value={(form as any)[f.key]}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                    placeholder={f.placeholder}
                    className="w-full text-sm p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-500 bg-slate-50"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Role
                </label>
                <select
                  value={form.role}
                  onChange={(e) => setForm({ ...form, role: e.target.value })}
                  className="w-full text-sm p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none focus:ring-2 focus:ring-emerald-400/30"
                >
                  {["Executive", "Advisory", "General", "Volunteer"].map(
                    (r) => (
                      <option key={r}>{r}</option>
                    ),
                  )}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Bio
                </label>
                <textarea
                  rows={3}
                  value={form.bio}
                  onChange={(e) => setForm({ ...form, bio: e.target.value })}
                  placeholder="Brief description..."
                  className="w-full text-sm p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-500 bg-slate-50"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-2.5 rounded-xl bg-emerald-800 hover:bg-emerald-900 text-white text-sm font-bold transition-colors"
                >
                  {editItem ? "Save Changes" : "Add Member"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  SECTION: Events
// ============================================================
function EventsManager() {
  const [events, setEvents] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [editItem, setEditItem] = useState<any>(null);
  const [form, setForm] = useState({
    title: "",
    date: "",
    time: "",
    location: "",
    description: "",
    image: "",
    category: "Cultural",
  });

  const fetch_ = async () => {
    setLoading(true);
    try {
      const r = await fetch(`${API_BASE_URL}/events`);
      const d = await r.json();
      setEvents(d.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch_();
  }, []);

  const openAdd = () => {
    setEditItem(null);
    setForm({
      title: "",
      date: "",
      time: "",
      location: "",
      description: "",
      image: "",
      category: "Cultural",
    });
    setModalOpen(true);
  };
  const openEdit = (e: any) => {
    setEditItem(e);
    setForm({
      title: e.title,
      date: e.date,
      time: e.time,
      location: e.location,
      description: e.description,
      image: e.image,
      category: e.category || "Cultural",
    });
    setModalOpen(true);
  };

  const handleSave = async () => {
    if (!form.title || !form.date) {
      toast.error("Title and date required");
      return;
    }
    try {
      const method = editItem ? "PUT" : "POST";
      const url = editItem
        ? `${API_BASE_URL}/events/${editItem._id}`
        : `${API_BASE_URL}/events`;
      const r = await fetch(url, {
        method,
        headers: authHeaders(),
        body: JSON.stringify(form),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success(editItem ? "Event updated!" : "Event created!");
      setModalOpen(false);
      fetch_();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this event?")) return;
    try {
      const r = await fetch(`${API_BASE_URL}/events/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Event deleted!");
      fetch_();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-emerald-900">
            Events Management
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {events.length} events scheduled
          </p>
        </div>
        <button
          onClick={openAdd}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md"
        >
          <Plus className="h-4 w-4" /> New Event
        </button>
      </div>

      {loading ? (
        <div className="space-y-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="h-28 rounded-2xl bg-slate-100 animate-pulse"
            />
          ))}
        </div>
      ) : events.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-2xl">
          <Calendar className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400">
            No events yet. Schedule the first one!
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {events.map((ev) => (
            <div
              key={ev._id}
              className="flex gap-4 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all"
            >
              <img
                src={
                  ev.image ||
                  "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=120&q=80"
                }
                alt={ev.title}
                className="w-24 h-24 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <span className="text-[10px] font-bold bg-amber-100 text-amber-700 px-2 py-0.5 rounded-full">
                      {ev.category || "General"}
                    </span>
                    <h3 className="font-bold text-slate-900 mt-1">
                      {ev.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      📅 {ev.date} • 🕐 {ev.time} • 📍 {ev.location}
                    </p>
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button
                      onClick={() => openEdit(ev)}
                      className="p-2 rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50"
                    >
                      <Edit3 className="h-4 w-4" />
                    </button>
                    <button
                      onClick={() => handleDelete(ev._id)}
                      className="p-2 rounded-lg border border-rose-100 text-rose-500 hover:bg-rose-50"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
                <p className="text-xs text-slate-500 line-clamp-1 mt-1">
                  {ev.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-xl font-bold text-emerald-900 mb-5">
              {editItem ? "Edit Event" : "Schedule Event"}
            </h3>
            <div className="space-y-3">
              {[
                {
                  label: "Event Title",
                  key: "title",
                  placeholder: "Eid Gathering 2026",
                },
                {
                  label: "Time",
                  key: "time",
                  placeholder: "6:00 PM - 10:00 PM",
                },
                {
                  label: "Location",
                  key: "location",
                  placeholder: "Heritage Hall, Detroit",
                },
                {
                  label: "Image URL",
                  key: "image",
                  placeholder: "https://images.unsplash.com/...",
                },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    {f.label}
                  </label>
                  <input
                    value={(form as any)[f.key]}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                    placeholder={f.placeholder}
                    className="w-full text-sm p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400/30 focus:border-amber-500 bg-slate-50"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Date
                </label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="w-full text-sm p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400/30 bg-slate-50"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Category
                </label>
                <select
                  value={form.category}
                  onChange={(e) =>
                    setForm({ ...form, category: e.target.value })
                  }
                  className="w-full text-sm p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none"
                >
                  {[
                    "Cultural",
                    "Religious",
                    "Community",
                    "Youth",
                    "Sports",
                    "General",
                  ].map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Event details..."
                  className="w-full text-sm p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-amber-400/30 bg-slate-50"
                />
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-2.5 rounded-xl bg-amber-600 hover:bg-amber-700 text-white text-sm font-bold"
                >
                  {editItem ? "Save Changes" : "Create Event"}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  SECTION: Advertisements
// ============================================================
function AdsManager() {
  const [ads, setAds] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [form, setForm] = useState({
    sponsorName: "",
    description: "",
    image: "",
    link: "",
    type: "card",
  });

  const fetch_ = async () => {
    setLoading(true);
    try {
      const r = await fetch(`${API_BASE_URL}/ads`);
      const d = await r.json();
      setAds(d.data || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetch_();
  }, []);

  const handleSave = async () => {
    if (!form.sponsorName || !form.image || !form.link) {
      toast.error("Name, image & link required");
      return;
    }
    try {
      const r = await fetch(`${API_BASE_URL}/ads`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify(form),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Ad published!");
      setModalOpen(false);
      setForm({
        sponsorName: "",
        description: "",
        image: "",
        link: "",
        type: "card",
      });
      fetch_();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Remove this ad?")) return;
    try {
      const r = await fetch(`${API_BASE_URL}/ads/${id}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Ad removed!");
      fetch_();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-emerald-900">
            Advertisements
          </h2>
          <p className="text-sm text-slate-500 mt-0.5">
            {ads.length} active ads
          </p>
        </div>
        <button
          onClick={() => setModalOpen(true)}
          className="flex items-center gap-2 bg-violet-600 hover:bg-violet-700 text-white px-4 py-2.5 rounded-xl text-sm font-bold transition-all shadow-md"
        >
          <Plus className="h-4 w-4" /> Place Ad
        </button>
      </div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[1, 2].map((i) => (
            <div
              key={i}
              className="h-36 rounded-2xl bg-slate-100 animate-pulse"
            />
          ))}
        </div>
      ) : ads.length === 0 ? (
        <div className="text-center py-20 border-2 border-dashed border-slate-200 rounded-2xl">
          <Megaphone className="h-10 w-10 text-slate-300 mx-auto mb-3" />
          <p className="text-slate-400">No ads yet. Add the first sponsor!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {ads.map((ad) => (
            <div
              key={ad._id}
              className="flex gap-3 bg-white border border-slate-200 rounded-2xl p-4 shadow-sm hover:shadow-md transition-all"
            >
              <img
                src={ad.image}
                alt={ad.sponsorName}
                className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-bold bg-violet-100 text-violet-700 px-2 py-0.5 rounded-full">
                      {ad.type} ad
                    </span>
                    <h3 className="font-bold text-slate-900 truncate mt-0.5">
                      {ad.sponsorName}
                    </h3>
                    <p className="text-xs text-slate-500 line-clamp-2 mt-0.5">
                      {ad.description}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(ad._id)}
                    className="ml-2 p-1.5 rounded-lg border border-rose-100 text-rose-500 hover:bg-rose-50 shrink-0"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
                <a
                  href={ad.link}
                  target="_blank"
                  rel="noreferrer"
                  className="text-xs text-teal-600 font-bold hover:underline mt-1 block truncate"
                >
                  {ad.link}
                </a>
              </div>
            </div>
          ))}
        </div>
      )}

      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl p-6 max-h-[90vh] overflow-y-auto">
            <button
              onClick={() => setModalOpen(false)}
              className="absolute top-4 right-4 p-1.5 rounded-lg hover:bg-slate-100 text-slate-400"
            >
              <X className="h-5 w-5" />
            </button>
            <h3 className="text-xl font-bold text-emerald-900 mb-5">
              Place Advertisement
            </h3>
            <div className="space-y-3">
              {[
                {
                  label: "Business Name",
                  key: "sponsorName",
                  placeholder: "GCAM Grocery",
                },
                {
                  label: "Website URL",
                  key: "link",
                  placeholder: "https://example.com",
                },
                {
                  label: "Image URL",
                  key: "image",
                  placeholder: "https://images.unsplash.com/...",
                },
                {
                  label: "Description",
                  key: "description",
                  placeholder: "Brief description of your business...",
                },
              ].map((f) => (
                <div key={f.key}>
                  <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                    {f.label}
                  </label>
                  <input
                    value={(form as any)[f.key]}
                    onChange={(e) =>
                      setForm({ ...form, [f.key]: e.target.value })
                    }
                    placeholder={f.placeholder}
                    className="w-full text-sm p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-violet-400/30 focus:border-violet-500 bg-slate-50"
                  />
                </div>
              ))}
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
                  Ad Type
                </label>
                <select
                  value={form.type}
                  onChange={(e) => setForm({ ...form, type: e.target.value })}
                  className="w-full text-sm p-2.5 rounded-xl border border-slate-200 bg-slate-50"
                >
                  <option value="card">Card</option>
                  <option value="banner">Banner</option>
                </select>
              </div>
              <div className="flex gap-3 pt-2">
                <button
                  onClick={() => setModalOpen(false)}
                  className="flex-1 py-2.5 rounded-xl border border-slate-200 text-sm font-bold text-slate-500"
                >
                  Cancel
                </button>
                <button
                  onClick={handleSave}
                  className="flex-1 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-700 text-white text-sm font-bold"
                >
                  Publish Ad
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ============================================================
//  SECTION: Gallery Upload
// ============================================================
function GalleryManager() {
  const [categories, setCategories] = useState<any[]>([]);
  const [galleries, setGalleries] = useState<any[]>([]);
  const [loading, setLoading] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [selectedCat, setSelectedCat] = useState("");
  const [newCatName, setNewCatName] = useState("");
  const [isDragging, setIsDragging] = useState(false);
  const [selectedFiles, setSelectedFiles] = useState<
    Array<{ id: string; file: File; preview: string }>
  >([]);
  const fileRef = useRef<HTMLInputElement>(null);

  const fetchAll = async () => {
    setLoading(true);
    try {
      const [catRes, imgRes] = await Promise.all([
        fetch(`${API_BASE_URL}/gallery/categories`),
        fetch(`${API_BASE_URL}/gallery`),
      ]);
      const catData = await catRes.json();
      const imgData = await imgRes.json();
      setCategories(catData.data || []);
      setGalleries(imgData.data || []);
    } finally {
      setLoading(false);
    }
  };

  const categoryCounts = categories.map((category: any) => {
    const count = (galleries as any[])
      .filter((gallery: any) => gallery.categoryId?._id === category._id)
      .reduce((sum, gallery) => sum + (gallery.imageUrls?.length || 0), 0);

    return {
      ...category,
      count,
    };
  });

  useEffect(() => {
    fetchAll();

    return () => {
      selectedFiles.forEach((item) => URL.revokeObjectURL(item.preview));
    };
  }, []);

  const addFilesToQueue = (files: FileList | File[]) => {
    const pickedFiles = Array.from(files || []);
    if (!pickedFiles.length) return;

    const nextFiles = pickedFiles.map((file) => ({
      id: `${file.name}-${file.lastModified}-${Math.random().toString(36).slice(2)}`,
      file,
      preview: URL.createObjectURL(file),
    }));

    setSelectedFiles((prev) => [...prev, ...nextFiles]);
  };

  const handlePickFiles = (event: React.ChangeEvent<HTMLInputElement>) => {
    addFilesToQueue(event.target.files || []);
    event.target.value = "";
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
  };

  const handleDropFiles = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    addFilesToQueue(event.dataTransfer.files);
  };

  const removeSelectedFile = (id: string) => {
    setSelectedFiles((prev) => {
      const target = prev.find((item) => item.id === id);
      if (target) URL.revokeObjectURL(target.preview);
      return prev.filter((item) => item.id !== id);
    });
  };

  const handleCreateCategory = async () => {
    if (!newCatName.trim()) {
      toast.error("Enter category name");
      return;
    }
    try {
      const r = await fetch(`${API_BASE_URL}/gallery/create-category`, {
        method: "POST",
        headers: authHeaders(),
        body: JSON.stringify({ name: newCatName }),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Category created!");
      setNewCatName("");
      fetchAll();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  const handleUpload = async () => {
    if (!selectedCat) {
      toast.error("Select a category first");
      return;
    }
    if (!selectedFiles.length) {
      toast.error("Select images to upload");
      return;
    }

    setUploading(true);
    setUploadProgress(0);

    try {
      const token = localStorage.getItem("admin_token");
      const formData = new FormData();
      formData.append("categoryId", selectedCat);
      selectedFiles.forEach((item) => formData.append("images", item.file));

      await new Promise<void>((resolve, reject) => {
        const xhr = new XMLHttpRequest();

        xhr.open("POST", `${API_BASE_URL}/gallery/upload-images`);
        xhr.setRequestHeader("Authorization", `Bearer ${token}`);

        xhr.upload.addEventListener("progress", (event) => {
          if (event.lengthComputable) {
            setUploadProgress(Math.round((event.loaded / event.total) * 100));
          }
        });

        xhr.onload = () => {
          if (xhr.status >= 200 && xhr.status < 300) {
            const response = JSON.parse(xhr.responseText || "{}");
            if (!response.success) {
              reject(new Error(response.message || "Upload failed"));
              return;
            }
            resolve();
            return;
          }

          reject(new Error("Upload failed"));
        };

        xhr.onerror = () => reject(new Error("Upload failed"));
        xhr.send(formData);
      });

      toast.success("Images uploaded to Cloudinary!");
      setSelectedFiles([]);
      setUploadProgress(100);
      if (fileRef.current) fileRef.current.value = "";
      fetchAll();
    } catch (e: any) {
      toast.error(e.message || "Upload failed");
    } finally {
      setUploading(false);
      setTimeout(() => setUploadProgress(0), 1200);
    }
  };

  const handleDeleteImage = async (galleryId: string, imageUrl: string) => {
    if (!confirm("Remove this image from the gallery?")) return;

    try {
      const r = await fetch(`${API_BASE_URL}/gallery/delete-image`, {
        method: "DELETE",
        headers: authHeaders(),
        body: JSON.stringify({ galleryId, imageUrl }),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Image removed!");
      fetchAll();
    } catch (e: any) {
      toast.error(e.message || "Unable to delete the selected image.");
    }
  };

  const handleDeleteCategory = async (catId: string) => {
    if (!confirm("Delete this category and ALL its images?")) return;
    try {
      const r = await fetch(`${API_BASE_URL}/gallery/category/${catId}`, {
        method: "DELETE",
        headers: authHeaders(),
      });
      const d = await r.json();
      if (!d.success) throw new Error(d.message);
      toast.success("Category deleted!");
      fetchAll();
    } catch (e: any) {
      toast.error(e.message);
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-emerald-900">
          Gallery Management
        </h2>
        <p className="text-sm text-slate-500 mt-0.5">
          Upload and manage community photos via Cloudinary
        </p>
      </div>

      {/* Create Category */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-3">Create New Category</h3>
        <div className="flex gap-3">
          <input
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            placeholder="e.g. Eid 2026, Pohela Boishakh..."
            className="flex-1 text-sm p-2.5 rounded-xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-400/30 focus:border-emerald-500 bg-slate-50"
          />
          <button
            onClick={handleCreateCategory}
            className="px-4 py-2.5 bg-emerald-800 hover:bg-emerald-900 text-white rounded-xl text-sm font-bold"
          >
            Create
          </button>
        </div>
      </div>

      {/* Upload images */}
      <div className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm">
        <h3 className="font-bold text-slate-800 mb-3">Upload Photos</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-xs font-bold text-slate-500 uppercase mb-1">
              Select Category
            </label>
            <div className="flex flex-wrap gap-2 mb-3">
              {categoryCounts.map((category: any) => (
                <button
                  key={category._id}
                  type="button"
                  onClick={() => setSelectedCat(category._id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-bold border transition-colors ${
                    selectedCat === category._id
                      ? "bg-emerald-700 text-white border-emerald-700"
                      : "bg-slate-50 text-slate-600 border-slate-200 hover:bg-emerald-50"
                  }`}
                >
                  {category.name}{" "}
                  <span className="opacity-70">({category.count})</span>
                </button>
              ))}
            </div>
            <select
              value={selectedCat}
              onChange={(e) => setSelectedCat(e.target.value)}
              className="w-full text-sm p-2.5 rounded-xl border border-slate-200 bg-slate-50 focus:outline-none"
            >
              <option value="">-- Choose category --</option>
              {categories.map((c: any) => (
                <option key={c._id} value={c._id}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDropFiles}
            className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center cursor-pointer transition-colors ${
              isDragging
                ? "border-emerald-600 bg-emerald-50"
                : "border-slate-200 hover:bg-slate-50"
            }`}
          >
            <Upload className="h-8 w-8 text-slate-300 mb-2" />
            <p className="text-sm text-slate-400 font-medium">
              {isDragging
                ? "Drop images here to upload"
                : "Click or drag multiple images here"}
            </p>
            <p className="text-xs text-slate-400 mt-1">
              JPG, PNG, WEBP up to 10MB each
            </p>
          </div>

          <input
            ref={fileRef}
            type="file"
            multiple
            accept="image/*"
            className="hidden"
            onChange={handlePickFiles}
          />

          {selectedFiles.length > 0 && (
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <p className="text-xs font-bold uppercase text-slate-500">
                  Selected Previews
                </p>
                <span className="text-xs text-slate-400">
                  {selectedFiles.length} image(s)
                </span>
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                {selectedFiles.map((item) => (
                  <div
                    key={item.id}
                    className="relative group overflow-hidden rounded-xl border border-slate-200 bg-slate-50"
                  >
                    <img
                      src={item.preview}
                      alt={item.file.name}
                      className="aspect-square w-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeSelectedFile(item.id)}
                      className="absolute top-2 right-2 rounded-full bg-black/70 text-white p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      aria-label={`Remove ${item.file.name}`}
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/65 to-transparent px-2 py-1.5 text-[10px] font-bold text-white truncate">
                      {item.file.name}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {uploading && (
            <div className="space-y-2">
              <div className="flex items-center justify-between text-xs font-bold text-slate-500">
                <span>Upload progress</span>
                <span>{uploadProgress}%</span>
              </div>
              <div className="h-2.5 w-full rounded-full bg-slate-100 overflow-hidden">
                <div
                  className="h-full rounded-full bg-emerald-600 transition-all duration-300"
                  style={{ width: `${uploadProgress}%` }}
                />
              </div>
            </div>
          )}

          <button
            onClick={handleUpload}
            disabled={uploading}
            className="w-full py-3 bg-teal-600 hover:bg-teal-700 disabled:opacity-50 text-white rounded-xl text-sm font-bold transition-colors"
          >
            {uploading
              ? `Uploading to Cloudinary... ${uploadProgress}%`
              : "Upload Images"}
          </button>
        </div>
      </div>

      {/* Gallery grid by category */}
      {loading ? (
        <div className="grid grid-cols-3 gap-3">
          {[1, 2, 3, 4, 5, 6].map((i) => (
            <div
              key={i}
              className="aspect-square rounded-xl bg-slate-100 animate-pulse"
            />
          ))}
        </div>
      ) : (
        galleries.map((gallery: any) => (
          <div
            key={gallery._id}
            className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-slate-800">
                {gallery.categoryId?.name || "Gallery"}
              </h3>
              <button
                onClick={() =>
                  handleDeleteCategory(gallery.categoryId?._id || gallery._id)
                }
                className="flex items-center gap-1 text-xs font-bold text-rose-500 hover:text-rose-700 border border-rose-100 px-3 py-1.5 rounded-lg hover:bg-rose-50"
              >
                <Trash2 className="h-3.5 w-3.5" /> Delete Category
              </button>
            </div>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
              {gallery.imageUrls?.map((url: string, i: number) => (
                <div
                  key={i}
                  className="aspect-square rounded-xl overflow-hidden border border-slate-100 group relative"
                >
                  <img
                    src={url}
                    alt=""
                    className="h-full w-full object-cover group-hover:scale-110 transition-transform duration-500"
                  />
                  <button
                    type="button"
                    onClick={() => handleDeleteImage(gallery._id, url)}
                    className="absolute top-2 right-2 rounded-full bg-black/70 text-white p-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                    aria-label="Delete image"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        ))
      )}
    </div>
  );
}

// ============================================================
//  DASHBOARD OVERVIEW
// ============================================================
function DashboardOverview({
  setActiveTab,
}: {
  setActiveTab: (tab: string) => void;
}) {
  const [stats, setStats] = useState({
    members: 0,
    events: 0,
    ads: 0,
    photos: 0,
  });
  const [seedLoading, setSeedLoading] = useState(false);

  const loadStats = async () => {
    try {
      const [mr, er, ar, gr] = await Promise.all([
        fetch(`${API_BASE_URL}/members`),
        fetch(`${API_BASE_URL}/events`),
        fetch(`${API_BASE_URL}/ads`),
        fetch(`${API_BASE_URL}/gallery`),
      ]);
      const [md, ed, ad, gd] = await Promise.all([
        mr.json(),
        er.json(),
        ar.json(),
        gr.json(),
      ]);
      const photos = (gd.data || []).reduce(
        (acc: number, g: any) => acc + (g.imageUrls?.length || 0),
        0,
      );
      setStats({
        members: md.data?.length || 0,
        events: ed.data?.length || 0,
        ads: ad.data?.length || 0,
        photos,
      });
    } catch {}
  };

  useEffect(() => {
    loadStats();
  }, []);

  const handleSeedDemoData = async () => {
    setSeedLoading(true);
    try {
      const token = localStorage.getItem("admin_token");
      const response = await fetch(`${API_BASE_URL}/admin/seed-demo-data`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      const data = await response.json();
      if (data.success) {
        toast.success("✅ Demo data seeded successfully!");
        loadStats();
      } else {
        toast.error(data.message || "Failed to seed demo data");
      }
    } catch (error) {
      toast.error("Error seeding demo data");
    } finally {
      setSeedLoading(false);
    }
  };

  const cards = [
    {
      label: "Total Members",
      value: stats.members,
      icon: Users,
      color: "bg-emerald-100 text-emerald-700",
      tab: "members",
    },
    {
      label: "Upcoming Events",
      value: stats.events,
      icon: Calendar,
      color: "bg-amber-100 text-amber-700",
      tab: "events",
    },
    {
      label: "Active Ads",
      value: stats.ads,
      icon: Megaphone,
      color: "bg-violet-100 text-violet-700",
      tab: "ads",
    },
    {
      label: "Gallery Photos",
      value: stats.photos,
      icon: Image,
      color: "bg-teal-100 text-teal-700",
      tab: "gallery",
    },
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-2xl font-bold text-emerald-900">
          Dashboard Overview
        </h2>
        <p className="text-sm text-slate-500 mt-0.5">
          Welcome to the GCAM Admin Portal
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((c) => {
          const Icon = c.icon;
          return (
            <button
              key={c.tab}
              onClick={() => setActiveTab(c.tab)}
              className="bg-white border border-slate-200 rounded-2xl p-5 shadow-sm hover:shadow-md hover:-translate-y-1 transition-all text-left group"
            >
              <div className={`inline-flex p-2.5 rounded-xl ${c.color} mb-3`}>
                <Icon className="h-5 w-5" />
              </div>
              <p className="text-3xl font-black text-slate-900">{c.value}</p>
              <p className="text-xs font-semibold text-slate-500 mt-0.5">
                {c.label}
              </p>
              <div className="flex items-center gap-1 mt-3 text-[10px] font-bold text-teal-600 opacity-0 group-hover:opacity-100 transition-opacity">
                Manage <ChevronRight className="h-3 w-3" />
              </div>
            </button>
          );
        })}
      </div>

      <div className="bg-emerald-900 rounded-3xl p-6 text-white relative overflow-hidden">
        <div className="absolute -top-10 -right-10 w-40 h-40 rounded-full bg-teal-500/20 blur-3xl" />
        <div className="relative">
          <h3 className="text-xl font-bold mb-1">
            Greater Cumilla Association of Michigan
          </h3>
          <p className="text-emerald-200 text-sm">
            Unity · Community · Culture — Managing your community with ease.
          </p>
          <div className="flex flex-wrap gap-3 mt-4">
            {["members", "events", "gallery", "ads"].map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className="px-4 py-2 bg-white/10 hover:bg-white/20 rounded-xl text-sm font-bold capitalize transition-colors"
              >
                {tab}
              </button>
            ))}
            <button
              onClick={handleSeedDemoData}
              disabled={seedLoading}
              className="px-4 py-2 bg-teal-500 hover:bg-teal-600 disabled:opacity-50 rounded-xl text-sm font-bold transition-colors"
            >
              {seedLoading ? "⏳ Seeding..." : "🌱 Seed Demo Data"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ============================================================
//  MAIN DASHBOARD
// ============================================================
export default function Dashboard() {
  const [activeTab, setActiveTab] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("admin_token");
    localStorage.removeItem("admin_email");
    navigate("/admin/login");
  };

  const navItems = [
    { key: "dashboard", label: "Overview", icon: LayoutDashboard },
    { key: "members", label: "Members", icon: Users },
    { key: "events", label: "Events", icon: Calendar },
    { key: "ads", label: "Advertisements", icon: Megaphone },
    { key: "gallery", label: "Gallery Upload", icon: Image },
  ];

  const renderContent = () => {
    switch (activeTab) {
      case "dashboard":
        return <DashboardOverview setActiveTab={setActiveTab} />;
      case "members":
        return <MembersManager />;
      case "events":
        return <EventsManager />;
      case "ads":
        return <AdsManager />;
      case "gallery":
        return <GalleryManager />;
      default:
        return <DashboardOverview setActiveTab={setActiveTab} />;
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 font-sans flex">
      <Toaster position="top-center" />

      {/* Sidebar */}
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-64 bg-white border-r border-slate-200 shadow-xl transform transition-transform duration-300 
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full"} lg:relative lg:translate-x-0 lg:flex lg:flex-col`}
      >
        {/* Logo */}
        <div className="p-5 border-b border-slate-100">
          <div className="flex items-center gap-2">
            <div className="w-9 h-9 rounded-xl bg-emerald-800 flex items-center justify-center text-white font-black text-sm">
              G
            </div>
            <div>
              <p className="font-black text-emerald-900 leading-none">GCAM</p>
              <p className="text-[10px] text-slate-400 font-semibold">
                Admin Portal
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.key}
                onClick={() => {
                  setActiveTab(item.key);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-semibold transition-all
                  ${activeTab === item.key ? "bg-emerald-50 text-emerald-800 shadow-sm" : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"}`}
              >
                <Icon
                  className={`h-4 w-4 ${activeTab === item.key ? "text-emerald-600" : "text-slate-400"}`}
                />
                {item.label}
              </button>
            );
          })}
        </nav>

        {/* Admin info + logout */}
        <div className="p-3 border-t border-slate-100">
          <div className="p-3 rounded-xl bg-slate-50 mb-2">
            <p className="text-xs font-bold text-slate-800 truncate">
              {localStorage.getItem("admin_email") || "admin@gcam.org"}
            </p>
            <p className="text-[10px] text-slate-400 mt-0.5">
              Super Administrator
            </p>
          </div>
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm font-semibold text-rose-600 hover:bg-rose-50 transition-colors"
          >
            <LogOut className="h-4 w-4" /> Sign Out
          </button>
        </div>
      </aside>

      {/* Mobile overlay */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Main */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Topbar */}
        <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 lg:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden p-2 rounded-lg hover:bg-slate-100 text-slate-600"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="font-bold text-slate-900 leading-none capitalize">
                {activeTab === "dashboard"
                  ? "Dashboard"
                  : navItems.find((n) => n.key === activeTab)?.label}
              </h1>
              <p className="text-xs text-slate-400 mt-0.5">
                Greater Cumilla Association of Michigan
              </p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="hidden sm:flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-full">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse" />
              Live
            </span>
            <a
              href="/"
              className="text-xs font-bold text-slate-500 hover:text-slate-800 px-3 py-1.5 rounded-lg hover:bg-slate-100 transition-colors"
            >
              View Site →
            </a>
          </div>
        </header>

        {/* Content */}
        <main className="flex-1 p-4 lg:p-6">{renderContent()}</main>
      </div>
    </div>
  );
}
