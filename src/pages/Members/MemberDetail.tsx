import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { API_BASE_URL } from "../../config";
import { ArrowLeft, Phone, Mail, Award } from "lucide-react";

const roleBadge: Record<string, string> = {
  Executive:
    "bg-rose-50 text-rose-600 border-rose-200 dark:bg-rose-950/30 dark:text-rose-400",
  Advisory:
    "bg-amber-50 text-amber-600 border-amber-200 dark:bg-amber-950/30 dark:text-amber-400",
  General:
    "bg-teal-50 text-teal-600 border-teal-200 dark:bg-teal-950/30 dark:text-teal-400",
  Volunteer:
    "bg-violet-50 text-violet-600 border-violet-200 dark:bg-violet-950/30 dark:text-violet-400",
};

const MemberDetail: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const [member, setMember] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!id) return;
    fetch(`${API_BASE_URL}/members/${id}`)
      .then((r) => r.json())
      .then((d) => {
        setMember(d.data || null);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-slate-400 text-sm animate-pulse">Loading member profile...</p>
      </div>
    );
  }

  if (!member)
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4">
        <p className="text-slate-500 font-semibold">Member not found.</p>
        <Link
          to="/members"
          className="text-teal-600 text-sm flex items-center gap-1 hover:underline"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Members Directory
        </Link>
      </div>
    );

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors py-12">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <Link
          to="/members"
          className="inline-flex items-center gap-1.5 text-sm font-bold text-slate-400 hover:text-slate-700 dark:hover:text-white transition-colors mb-6 group"
        >
          <ArrowLeft className="h-4 w-4 group-hover:-translate-x-1 transition-transform" />{" "}
          Back to Directory
        </Link>

        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 shadow-lg overflow-hidden">
          {/* Cover Banner */}
          <div className="h-36 bg-gradient-to-r from-teal-600 via-rose-600 to-amber-600 relative">
            <div className="absolute inset-0 bg-slate-950/20" />
            <div className="absolute bottom-4 right-6 text-xs text-white/80 font-bold tracking-widest uppercase">
              GCAM Michigan
            </div>
          </div>

          <div className="px-8 pb-10 -mt-14 relative">
            {/* Avatar */}
            <div className="h-28 w-28 rounded-2xl border-4 border-white dark:border-slate-900 overflow-hidden shadow-lg mb-4">
              <img
                src={member.image || "https://ui-avatars.com/api/?name="+encodeURIComponent(member.name)+"&background=064e3b&color=fff"}
                alt={member.name}
                className="h-full w-full object-cover"
              />
            </div>

            {/* Identity */}
            <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 mb-6">
              <div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white">
                  {member.name}
                </h1>
                <span
                  className={`inline-block mt-2 rounded-full border px-3 py-0.5 text-xs font-bold uppercase ${roleBadge[member.role] || "bg-slate-100 text-slate-600"}`}
                >
                  {member.role} Member
                </span>
              </div>
              <div className="flex gap-3">
                <a
                  href={`tel:${member.phone.replace(/[^0-9+]/g, "")}`}
                  className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 text-white px-4 py-2.5 rounded-xl text-xs font-bold shadow transition-colors"
                >
                  <Phone className="h-4 w-4" /> {member.phone}
                </a>
                <a
                  href={`mailto:${member.email}`}
                  className="flex items-center gap-2 border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 px-4 py-2.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-300 transition-colors"
                >
                  <Mail className="h-4 w-4" /> Email
                </a>
              </div>
            </div>

            {/* Bio */}
            <div className="border-t border-slate-100 dark:border-slate-800 pt-6 space-y-4">
              <h2 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                <Award className="h-5 w-5 text-teal-500" /> Biography
              </h2>
              <p className="text-slate-600 dark:text-slate-400 text-sm leading-relaxed">
                {member.bio}
              </p>
              <div className="rounded-2xl bg-teal-50 dark:bg-teal-950/20 border border-teal-100 dark:border-teal-900 p-5">
                <p className="text-xs font-semibold text-teal-700 dark:text-teal-400 leading-relaxed">
                  As a <strong>{member.role}</strong> coordinator,{" "}
                  {member.name.split(" ")[0]} supports GCAM's mission of
                  promoting Cumilla culture, fostering unity among Michigan
                  families, and coordinating community events.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default MemberDetail;
