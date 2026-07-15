import { Link } from "react-router-dom";
import {
  History,
  Users,
  MessageCircle,
  ArrowRight,
  ExternalLink,
  CalendarDays,
  MapPin,
  HeartHandshake,
} from "lucide-react";

import Hero from "../components/Hero";

const events = [
  {
    title: "Cumilla Cultural Night",
    category: "Cultural",
    date: "May 15, 2026 • 6:00 PM",
    location: "Detroit Hall",
    image: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=900",
    description:
      "An evening of traditional music, dance, and authentic Bengali cuisine celebrating our regional heritage.",
    button: "RSVP",
  },
  {
    title: "Annual General Meeting",
    category: "Meeting",
    date: "June 02, 2026 • 10:00 AM",
    location: "GCAM Center",
    image: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?w=900",
    description:
      "Join us for community discussion, future projects and leadership updates.",
    button: "Details",
  },
  {
    title: "Summer Youth Picnic",
    category: "Youth",
    date: "June 18, 2026 • 12:00 PM",
    location: "Island Lake State Park",
    image: "https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=900",
    description:
      "A fun-filled day with sports, games and networking for our youth members.",
    button: "Register",
  },
];

const Home = () => {
  return (
    <>
      <Hero />

      {/* WHO WE ARE */}

      <section className="bg-white py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-14 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <h2 className="text-4xl font-bold text-emerald-950">
                Who We Are
              </h2>

              <p className="mt-4 text-lg text-slate-600">
                Rooted in tradition, growing in Michigan. GCAM is more than an
                organization; it is a family preserving Cumilla culture through
                community action and cultural exchange.
              </p>
            </div>

            <Link
              to="/about"
              className="flex items-center gap-2 font-semibold text-teal-700"
            >
              Learn about our mission
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="grid gap-6 md:grid-cols-4 md:grid-rows-2 md:h-[600px]">
            <div className="group relative overflow-hidden rounded-3xl md:col-span-2 md:row-span-2">
              <img
                src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1000"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                alt=""
              />

              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/90 to-transparent" />

              <div className="absolute bottom-0 p-8 text-white">
                <h3 className="text-2xl font-bold">Our Community Roots</h3>

                <p className="mt-2 text-white/80">
                  Connecting generations of Cumilla diaspora across Michigan.
                </p>
              </div>
            </div>

            <div className="group rounded-3xl border border-teal-200 bg-teal-50 p-8 transition-all duration-300 hover:-translate-y-1 hover:border-teal-300 hover:shadow-xl md:col-span-2">
              <div className="flex h-full flex-col justify-between">
                {/* Top */}
                <div className="flex items-start justify-between">
                  <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-teal-600 text-white shadow-md transition-all duration-300 group-hover:scale-105 group-hover:rotate-3">
                    <History size={30} />
                  </div>

                  <button className="rounded-xl p-2 text-slate-500 transition-all duration-300 hover:bg-white hover:text-teal-600">
                    <ExternalLink size={20} />
                  </button>
                </div>

                {/* Content */}
                <div className="mt-10">
                  <span className="inline-flex rounded-full border border-teal-200 bg-white px-3 py-1 text-xs font-semibold uppercase tracking-wider text-teal-700">
                    Featured
                  </span>

                  <h3 className="mt-5 text-3xl font-bold tracking-tight text-emerald-950">
                    Digital Heritage
                  </h3>

                  <p className="mt-4 max-w-lg leading-7 text-slate-600">
                    Archiving our history, traditions, and stories in a secure
                    digital collection that preserves our cultural identity for
                    future generations.
                  </p>

                  <div className="mt-8 flex items-center justify-between border-t border-teal-200 pt-5">
                    <span className="text-sm font-medium text-slate-500">
                      Preserve • Protect • Inspire
                    </span>

                    <button className="flex items-center gap-2 font-semibold text-teal-700 transition-all duration-300 hover:gap-3">
                      Learn More
                      <svg
                        className="h-4 w-4"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        viewBox="0 0 24 24"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M9 5l7 7-7 7"
                        />
                      </svg>
                    </button>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-3xl border p-8 flex flex-col justify-between hover:border-teal-600">
              <div className="w-fit rounded-xl bg-orange-900 p-3 text-white">
                <Users />
              </div>

              <div>
                <h3 className="font-bold text-xl">Leadership</h3>

                <p className="text-sm text-slate-500">Meet the board members</p>
              </div>
            </div>

            <div className="rounded-3xl border p-8 flex flex-col justify-between hover:border-teal-600">
              <div className="w-fit rounded-xl bg-emerald-900 p-3 text-white">
                <MessageCircle />
              </div>

              <div>
                <h3 className="font-bold text-xl">Contact Us</h3>

                <p className="text-sm text-slate-500">Get in touch with us</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EVENTS */}

      <section className="bg-slate-50 py-24">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex justify-between">
            <div>
              <h2 className="text-4xl font-bold text-emerald-950">
                Featured Upcoming Events
              </h2>

              <div className="mt-3 h-1.5 w-24 rounded-full bg-teal-600" />
            </div>

            <Link to="/events" className="hidden md:block font-semibold">
              View Calendar
            </Link>
          </div>

          <div className="grid gap-8 md:grid-cols-3">
            {events.map((event) => (
              <div
                key={event.title}
                className="overflow-hidden rounded-3xl bg-white shadow-sm transition hover:-translate-y-2 hover:shadow-xl"
              >
                <img
                  src={event.image}
                  className="h-56 w-full object-cover"
                  alt=""
                />

                <div className="p-6">
                  <span className="text-sm font-semibold text-teal-700">
                    {event.category}
                  </span>

                  <h3 className="mt-3 text-2xl font-bold text-emerald-950">
                    {event.title}
                  </h3>

                  <p className="mt-3 text-slate-600">{event.description}</p>

                  <div className="mt-5 space-y-2 text-sm text-slate-500">
                    <p className="flex gap-2">
                      <CalendarDays size={16} />
                      {event.date}
                    </p>

                    <p className="flex gap-2">
                      <MapPin size={16} />
                      {event.location}
                    </p>
                  </div>

                  <button className="mt-5 flex items-center gap-2 text-teal-700 font-semibold">
                    {event.button}
                    <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SUPPORT FUND */}

      <section className="bg-white py-12">
        <div className="mx-auto max-w-7xl px-6">
          <div className="flex flex-col items-center justify-between gap-8 rounded-3xl bg-emerald-950 p-10 md:flex-row">
            <div className="flex flex-col items-center gap-6 text-center md:flex-row md:text-left">
              <div className="rounded-2xl bg-white/10 p-6 text-white">
                <HeartHandshake size={45} />
              </div>

              <div>
                <h2 className="text-3xl font-bold text-white">
                  Member Support Fund
                </h2>

                <p className="mt-3 text-emerald-100">
                  Supporting our members during challenging times.
                </p>
              </div>
            </div>

            <Link
              to="/support"
              className="rounded-xl bg-white px-8 py-4 font-semibold text-emerald-950"
            >
              Learn More
            </Link>
          </div>
        </div>
      </section>
    </>
  );
};

export default Home;
