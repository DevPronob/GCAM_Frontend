import React from "react";
import { Link } from "react-router-dom";
import { Users, Image as ImageIcon, HeartHandshake } from "lucide-react";

const pillars = [
  {
    icon: HeartHandshake,
    title: "Unity",
    garo: "Nang·rima",
    description:
      "Strengthening bonds among Garo families across Maryland through shared values and mutual support.",
    color: "from-rose-500 to-rose-600",
    bg: "bg-rose-50 dark:bg-rose-950/20",
    iconColor: "text-rose-500",
    link: "/members",
    linkLabel: "Meet Our Members",
  },
  {
    icon: Users,
    title: "Community",
    garo: "Song·sal",
    description:
      "Supporting local development, youth programs, and cultural education for the next generation.",
    color: "from-teal-500 to-teal-600",
    bg: "bg-teal-50 dark:bg-teal-950/20",
    iconColor: "text-teal-500",
    link: "/events",
    linkLabel: "Upcoming Events",
  },
  {
    icon: ImageIcon,
    title: "Culture",
    garo: "Dakbewal",
    description:
      "Preserving Garo language, Wangala dance, traditional music, and the rich heritage of Meghalaya.",
    color: "from-amber-500 to-amber-600",
    bg: "bg-amber-50 dark:bg-amber-950/20",
    iconColor: "text-amber-500",
    link: "/gallery",
    linkLabel: "View Gallery",
  },
];

const CategorySection: React.FC = () => {
  return (
    <section className="py-20 bg-white dark:bg-slate-900 border-b border-slate-100 dark:border-slate-800 transition-colors duration-300">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-widest text-rose-500 mb-3">
            Our Foundation
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-slate-900 dark:text-white">
            Built on Three Pillars
          </h2>
          <p className="mt-3 text-slate-500 dark:text-slate-400 text-sm max-w-xl mx-auto">
            Everything GCAM does flows from our core values — unity, community,
            and cultural preservation.
          </p>
        </div>

        {/* Pillar Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {pillars.map((p) => {
            const Icon = p.icon;
            return (
              <div
                key={p.title}
                className="group relative rounded-3xl border border-slate-100 dark:border-slate-800 bg-white dark:bg-slate-900 p-8 shadow-sm hover:shadow-xl hover:-translate-y-1 transition-all duration-300 overflow-hidden"
              >
                {/* Gradient top strip */}
                <div
                  className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${p.color}`}
                />

                <div
                  className={`inline-flex h-14 w-14 items-center justify-center rounded-2xl ${p.bg} mb-6`}
                >
                  <Icon className={`h-7 w-7 ${p.iconColor}`} />
                </div>

                <div className="space-y-1 mb-3">
                  <p
                    className={`text-xs font-bold uppercase tracking-widest ${p.iconColor}`}
                  >
                    {p.garo}
                  </p>
                  <h3 className="text-2xl font-black text-slate-900 dark:text-white">
                    {p.title}
                  </h3>
                </div>

                <p className="text-slate-500 dark:text-slate-400 text-sm leading-relaxed mb-6">
                  {p.description}
                </p>

                <Link
                  to={p.link}
                  className={`inline-flex items-center gap-1.5 text-xs font-bold ${p.iconColor} hover:gap-3 transition-all duration-200`}
                >
                  {p.linkLabel} →
                </Link>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default CategorySection;
