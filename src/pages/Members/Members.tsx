import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { API_BASE_URL } from "../../config";
import { Search, Phone, Info, UserPlus } from "lucide-react";

type RoleFilter = "All" | "Executive" | "Advisory" | "General" | "Volunteer";

const roleBadge: Record<string, string> = {
  Executive: "bg-rose-50 text-rose-600 dark:bg-rose-950/30 dark:text-rose-400",
  Advisory:
    "bg-amber-50 text-amber-600 dark:bg-amber-950/30 dark:text-amber-400",
  General: "bg-teal-50 text-teal-600 dark:bg-teal-950/30 dark:text-teal-400",
  Volunteer:
    "bg-violet-50 text-violet-600 dark:bg-violet-950/30 dark:text-violet-400",
};

const Members: React.FC = () => {
  const [members, setMembers] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [role, setRole] = useState<RoleFilter>("All");

  useEffect(() => {
    fetch(`${API_BASE_URL}/members`)
      .then((r) => r.json())
      .then((d) => {
        setMembers(d.data || []);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  const filtered = members.filter((m) => {
    const q = search.toLowerCase();
    return (
      (role === "All" || m.role === role) &&
      (m.name.toLowerCase().includes(q) ||
        m.phone.includes(q) ||
        m.role.toLowerCase().includes(q))
    );
  });

  const roles: RoleFilter[] = [
    "All",
    "Executive",
    "Advisory",
    "General",
    "Volunteer",
  ];

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      {/* Page Hero */}
      <div className="bg-gradient-to-br from-teal-800 via-teal-900 to-slate-900 px-4 py-16 text-white text-center">
        <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-2">
          Unity · Community · Culture
        </p>
        <h1 className="text-4xl md:text-5xl font-black mb-3">
          GCAM Members Directory
        </h1>
        <p className="text-teal-200 text-sm max-w-xl mx-auto">
          Connect with fellow Greater Cumilla Association of Michigan members. View profiles,
          roles, and reach out directly.
        </p>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-10">
        {/* Search + Filter Bar */}
        <div className="flex flex-col md:flex-row gap-4 items-center justify-between bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-4 shadow-sm mb-8">
          <div className="relative w-full md:w-80">
            <Search className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search by name, phone, role…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-slate-700 focus:outline-none focus:ring-2 focus:ring-teal-400/30 bg-slate-50 dark:bg-slate-950"
            />
          </div>
          <div className="flex flex-wrap gap-2">
            {roles.map((r) => (
              <button
                key={r}
                onClick={() => setRole(r)}
                className={`px-4 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  role === r
                    ? "bg-teal-600 text-white border-teal-600 shadow"
                    : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300 hover:border-teal-400"
                }`}
              >
                {r}
              </button>
            ))}
          </div>
          <Link
            to="/dashboard"
            className="shrink-0 flex items-center gap-1.5 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow transition-colors"
          >
            <UserPlus className="h-4 w-4" /> Add Member
          </Link>
        </div>

        {/* Members Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="h-48 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 animate-pulse" />
            ))}
          </div>
        ) : filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((member) => (
              <div
                key={member._id}
                className="group rounded-2xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Top colored stripe */}
                <div className="h-2 w-full bg-gradient-to-r from-teal-500 via-rose-500 to-amber-500" />
                <div className="p-6 space-y-4">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-2xl overflow-hidden border-2 border-slate-100 dark:border-slate-800 shadow shrink-0">
                      <img
                        src={member.image || "https://ui-avatars.com/api/?name="+encodeURIComponent(member.name)+"&background=064e3b&color=fff"}
                        alt={member.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div>
                      <span
                        className={`inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${roleBadge[member.role] || "bg-slate-100 text-slate-600"}`}
                      >
                        {member.role}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white mt-1 group-hover:text-teal-600 transition-colors">
                        {member.name}
                      </h3>
                    </div>
                  </div>
                  <p className="text-slate-500 dark:text-slate-400 text-xs leading-relaxed line-clamp-2">
                    {member.bio}
                  </p>
                </div>
                {/* Action Footer */}
                <div className="border-t border-slate-100 dark:border-slate-800 px-6 py-4 flex items-center justify-between bg-slate-50/50 dark:bg-slate-900/50">
                  <div>
                    <p className="text-[10px] text-slate-400 font-semibold uppercase">
                      Phone
                    </p>
                    <p className="text-xs font-bold text-slate-800 dark:text-white">
                      {member.phone}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <a
                      href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-teal-50 dark:bg-teal-950/20 text-teal-600 hover:bg-teal-100 transition-colors"
                      title="Call"
                    >
                      <Phone className="h-4 w-4" />
                    </a>
                    <Link
                      to={`/members/${member._id}`}
                      className="flex h-9 w-9 items-center justify-center rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-200 transition-colors"
                      title="View Profile"
                    >
                      <Info className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 bg-white dark:bg-slate-900 rounded-3xl border border-dashed border-slate-300 dark:border-slate-700">
            <p className="text-slate-400 text-sm">
              No members found. Try a different filter.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Members;
