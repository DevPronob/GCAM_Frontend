// src/pages/Home.tsx

import React from "react";
import {
  FiArrowRight,
  FiCalendar,
  FiMapPin,
  FiChevronRight,
  FiMenu,
} from "react-icons/fi";

// Semantic Inline SVG Icons replacing raw emojis
const ChevronRightIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={2.5}
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="m8.25 4.5 7.5 7.5-7.5 7.5"
    />
  </svg>
);

const BookOpenIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M12 6.042A8.967 8.967 0 0 0 6 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 0 1 6 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 0 1 6-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0 0 18 18a8.967 8.967 0 0 0-6 2.292m0-14.25v14.25"
    />
  </svg>
);

const UserGroupIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M18 18.72a9.094 9.094 0 0 0 3.741-.479 3 3 0 0 0-4.682-2.72m.94 3.198.001.031c0 .225-.012.447-.037.666A11.944 11.944 0 0 1 12 21c-2.17 0-4.207-.576-5.963-1.584A6.062 6.062 0 0 1 6 18.719m12 0a5.971 5.971 0 0 0-.941-3.197m0 0A5.995 5.995 0 0 0 12 12.75a5.995 5.995 0 0 0-5.058 2.772m0 0a3 3 0 0 0-4.681 2.72 8.986 8.986 0 0 0 3.74.477m.94-3.197a5.971 5.971 0 0 0-.94 3.197M15 6.75a3 3 0 1 1-6 0 3 3 0 0 1 6 0Zm6 3a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Zm-13.5 0a2.25 2.25 0 1 1-4.5 0 2.25 2.25 0 0 1 4.5 0Z"
    />
  </svg>
);

const EnvelopeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    {...props}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M21.75 6.75v10.5a2.25 2.25 0 0 1-2.25 2.25h-15a2.25 2.25 0 0 1-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0 0 19.5 4.5h-15a2.25 2.25 0 0 0-2.25 2.25m19.5 0v.243a2.25 2.25 0 0 1-1.07 1.916l-7.5 4.615a2.25 2.25 0 0 1-2.36 0L3.32 8.91a2.25 2.25 0 0 1-1.07-1.916V6.75"
    />
  </svg>
);

const Home = () => {
  return (
    <div className="bg-slate-50 text-slate-800">
      {/* =========================
            HERO SECTION
      ========================== */}

      <section className="relative min-h-screen flex items-center">
        {/* Background */}
        <img
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuDo0PqMQhkJo8QkRYyaKt6YGzl_FUhPQtIdPS2luW_jPzQ6uWb3IFDjpSDCFEB_m9jiZnfTl98cwzEHnWVbhfNMdNLHWk5HjJFWXmKkZkHDE3KlVry4yfxmMjawFePTKkiDI5OXpNdC-4gRSpy7XiFyjP2TzYdDrxLgqHy9MEUMSClECd5bSatyPt3pFSzGTrGFEImkaQg7aYjZkCTp7QITleQsEQCxsP0aDeYTsQQG8j2d39Q7AYQeaho60A8gDev_R0ZEUrmB2pU"
          alt=""
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-950/90 via-emerald-900/60 to-black/20" />

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-5 lg:px-8 py-24">
          <div className="max-w-2xl">
            <div className="inline-flex items-center bg-teal-400/20 border border-teal-300/40 rounded-full px-4 py-2 text-teal-200 mb-6">
              Michigan's Bengali Legacy
            </div>

            <h1 className="text-5xl md:text-6xl xl:text-7xl font-extrabold text-white leading-tight">
              Promoting Cumilla Culture in Michigan
            </h1>

            <p className="mt-8 text-lg md:text-xl text-slate-200 leading-8">
              Bridging heritage and future. We are a vibrant community dedicated
              to celebrating the rich traditions of Cumilla while flourishing in
              the heart of Michigan.
            </p>

            <div className="flex flex-wrap gap-5 mt-10">
              <button className="bg-teal-600 hover:bg-teal-700 text-white px-8 py-4 rounded-xl flex items-center gap-2 transition">
                Join Our Community
                <FiArrowRight />
              </button>

              <button className="border border-white text-white hover:bg-white hover:text-emerald-900 px-8 py-4 rounded-xl transition">
                Explore History
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
            WHO WE ARE
      ========================== */}

      <section className="py-24 bg-gradient-to-b from-white to-slate-50/50 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          {/* Heading Container */}
          <div className="flex flex-col lg:flex-row justify-between lg:items-end gap-6 mb-16">
            <div className="max-w-3xl space-y-4">
              <span className="inline-block px-3 py-1 bg-emerald-50 text-emerald-800 text-xs font-bold tracking-wider uppercase rounded-md border border-emerald-200/60">
                Our Identity
              </span>
              <h2 className="text-4xl sm:text-5xl font-extrabold tracking-tight text-emerald-950">
                Who We Are
              </h2>
              <p className="text-slate-600 text-lg leading-relaxed max-w-2xl">
                Rooted in tradition, growing in Michigan. GCAM is more than an
                organization—it is a family preserving the spirit of Cumilla
                through cultural exchange, leadership, and community service.
              </p>
            </div>

            <a
              href="#"
              className="group flex items-center inline-flex self-start lg:self-auto text-teal-700 font-bold text-sm tracking-wide bg-teal-50 hover:bg-teal-100/80 px-5 py-3 rounded-xl border border-teal-200/40 transition-all duration-200 active:scale-98"
            >
              Learn about our mission
              <ChevronRightIcon className="ml-2 h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
            </a>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
            {/* Main Large Visual Card */}
            <div className="md:col-span-2 lg:row-span-2 rounded-[2rem] overflow-hidden relative group min-h-[500px] lg:min-h-[600px] shadow-md border border-slate-100">
              <img
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAzuSrfSNvrZdfA3TKeMA2zv4W1uAiml3WTTP36bqLUOlSfhO5ef25px6hMwsV7uiGYrNrnF3EN_T5ip-QzaQJHwFi4GY1CJqCZ-H19Uvc8M0jV0WhGDee4FBuYCp2fy8cbOOpw6RN16TYb75jyek-ttB1rLjW95icgPwpi8jM_C9OetlZYiJiaF91j_a-841uYVR5zpKVt5e5zj28tzFp9WDjvWUZvtHnWEpxiW7tRO7nqMSsaGvZ9c5f-YbCVPiRDZur-GuDjc_s"
                alt="Cumilla community gathering"
                className="absolute inset-0 h-full w-full object-cover group-hover:scale-105 transition duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-950 via-emerald-950/40 to-transparent opacity-90" />

              <div className="absolute bottom-0 p-8 sm:p-10 text-white z-10 max-w-xl space-y-3">
                <h3 className="text-3xl font-extrabold tracking-tight">
                  Our Community Roots
                </h3>
                <p className="text-slate-200/90 leading-relaxed text-sm sm:text-base">
                  Connecting generations of the Cumilla diaspora across
                  Michigan, building an enduring ecosystem of mutual support.
                </p>
              </div>
            </div>

            {/* Digital Heritage Card */}
            <div className="bg-gradient-to-br from-teal-50/60 to-teal-50 rounded-[2rem] p-8 flex flex-col justify-between min-h-[280px] border border-teal-100/80 shadow-sm transition-all duration-300 hover:shadow-md">
              <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center shadow-md shadow-teal-600/20">
                <BookOpenIcon className="h-6 w-6" />
              </div>

              <div className="space-y-2 mt-8">
                <h3 className="text-2xl font-bold text-emerald-950 tracking-tight">
                  Digital Heritage
                </h3>
                <p className="text-slate-600 text-sm leading-relaxed">
                  Archiving our history and stories for future generations
                  through our comprehensive digital preservation initiative.
                </p>
              </div>
            </div>

            {/* Leadership Card */}
            <div className="bg-white border border-slate-200/80 rounded-[2rem] p-8 flex flex-col justify-between min-h-[280px] transition-all duration-300 hover:border-teal-600/50 hover:shadow-lg group cursor-pointer">
              <div className="w-12 h-12 rounded-2xl bg-orange-50 text-orange-600 flex items-center justify-center border border-orange-100">
                <UserGroupIcon className="h-6 w-6" />
              </div>

              <div className="mt-8 flex justify-between items-end">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-emerald-950 tracking-tight">
                    Leadership
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Meet our dedicated board members
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 opacity-0 group-hover:opacity-100 group-hover:bg-teal-50 group-hover:text-teal-700 transition-all duration-300">
                  <ChevronRightIcon className="h-4 w-4" />
                </div>
              </div>
            </div>

            {/* Contact Card */}
            <div className="bg-white border border-slate-200/80 rounded-[2rem] p-8 flex flex-col justify-between min-h-[280px] lg:col-start-4 lg:row-start-2 transition-all duration-300 hover:border-teal-600/50 hover:shadow-lg group cursor-pointer">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center border border-emerald-100">
                <EnvelopeIcon className="h-6 w-6" />
              </div>

              <div className="mt-8 flex justify-between items-end">
                <div className="space-y-1">
                  <h3 className="text-2xl font-bold text-emerald-950 tracking-tight">
                    Contact Us
                  </h3>
                  <p className="text-slate-500 text-sm">
                    Get in touch with the GCAM family
                  </p>
                </div>
                <div className="h-8 w-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 opacity-0 group-hover:opacity-100 group-hover:bg-teal-50 group-hover:text-teal-700 transition-all duration-300">
                  <ChevronRightIcon className="h-4 w-4" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
            FEATURED EVENTS
      ========================== */}

      <section className="py-20 bg-slate-100">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          {/* Heading */}

          <div className="flex flex-col md:flex-row justify-between md:items-center mb-12 gap-5">
            <div>
              <h2 className="text-4xl font-bold text-emerald-900">
                Featured Upcoming Events
              </h2>

              <div className="mt-3 h-1.5 w-24 rounded-full bg-teal-500" />
            </div>

            <button className="hidden md:flex items-center gap-2 text-emerald-900 font-semibold hover:text-teal-600 transition">
              <FiCalendar />
              View Calendar
            </button>
          </div>

          {/* Cards */}

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-8">
            {/* Card 1 */}

            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-2">
              <div className="relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBVBorKvxYIoRDlOI1893ENNJGQukL35y9Je9-GV6tqFy_AbuPZEuu1AOBg_grr2ihF1MYwHv-gZxJWO4EOHh8a7ZpTDSOWp0i58PH65osms2nRY7myDsB2XBXeLOxx1QIpoSKMsTmjZyN84LQuHNGkxrjo2EEFZRetABAD7WUIWPU97eqShpXGynABVqX39vYlrkF2xy2j6gmwPw4WOPB-4mVik8Xh9lv0Jk9drZBWpZFFM_GFKC7ufE6BB3TfY6k-2ZjTU4ljFgk"
                  alt=""
                  className="w-full h-64 object-cover"
                />

                <span className="absolute top-5 left-5 bg-white px-4 py-1 rounded-full text-sm font-semibold text-teal-600 shadow">
                  Cultural
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                  <FiCalendar />
                  May 15, 2024 • 6:00 PM
                </div>

                <h3 className="text-2xl font-bold text-emerald-900 mb-3">
                  Cumilla Cultural Night
                </h3>

                <p className="text-slate-600 mb-6">
                  An evening of traditional music, dance and authentic Bengali
                  cuisine celebrating our regional heritage.
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-slate-500">
                    <FiMapPin />
                    Detroit Hall
                  </div>

                  <button className="text-teal-600 flex items-center gap-2 font-semibold hover:gap-3 transition-all">
                    RSVP
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            </div>

            {/* Card 2 */}

            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-2">
              <div className="relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuCcbZPSeGb-yVqPr-vx3yJ0AUBt8Ba9xs00ZZD1aE-znhzF7XCuEtf4EJnOeDAt2VgWLNV38GU4ZRjM2MuBAiceymZehM-_WVgGJzf61rxaPSBgPjJH8ouOtqoqx_Y9ZeGgBlpf3Gpiaj8410e_Yu0aT4j8OMIfqUBoLRcL0VpJXps41H4wI55FTsuIMZiTtAeDQkNJwV1IAYoRdKbAbFdDAKfkTDnl7hi_IXHr70K2r9CshFzBs_2kih3OrWwN5BnBkwevc4_N5C8"
                  alt=""
                  className="w-full h-64 object-cover"
                />

                <span className="absolute top-5 left-5 bg-white px-4 py-1 rounded-full text-sm font-semibold text-orange-600 shadow">
                  Meeting
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                  <FiCalendar />
                  June 02, 2024 • 10:00 AM
                </div>

                <h3 className="text-2xl font-bold text-emerald-900 mb-3">
                  Annual General Meeting
                </h3>

                <p className="text-slate-600 mb-6">
                  Join us for the 2024 AGM to discuss future projects, community
                  growth and leadership elections.
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-slate-500">
                    <FiMapPin />
                    GCAM Center
                  </div>

                  <button className="text-teal-600 flex items-center gap-2 font-semibold hover:gap-3 transition-all">
                    Details
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            </div>

            {/* Card 3 */}

            <div className="bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition duration-300 hover:-translate-y-2">
              <div className="relative">
                <img
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuALXlsUPGSVeGc6DX3IkueoVNZRfnZcVOsQysN06BWgG_SBfb41y6ixXOC8UKQ33vS2ACVzVsdGJxOtTiedSzR3SnjgkGEVICpqHM-1f6-r6MYoYYQ43VgHnURsdowVlQZOOvLVWkzoS3b68datstCchnW6JNcrKzEhYk1WDhC6xmFL3m-6tjd0o6nTjpzxxi8oFK4COeQvITpM147WT0k1sCZSrc31FE55ygy6Gh6OzBp6ecGHD8X5wSAlQuNbeeY5r7HF1aIQzQ8"
                  alt=""
                  className="w-full h-64 object-cover"
                />

                <span className="absolute top-5 left-5 bg-white px-4 py-1 rounded-full text-sm font-semibold text-emerald-700 shadow">
                  Youth
                </span>
              </div>

              <div className="p-6">
                <div className="flex items-center gap-2 text-slate-500 text-sm mb-3">
                  <FiCalendar />
                  June 18, 2024 • 12:00 PM
                </div>

                <h3 className="text-2xl font-bold text-emerald-900 mb-3">
                  Summer Youth Picnic
                </h3>

                <p className="text-slate-600 mb-6">
                  A fun-filled day at the park with sports, games and networking
                  for our youth members.
                </p>

                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-2 text-slate-500">
                    <FiMapPin />
                    Island Lake State Park
                  </div>

                  <button className="text-teal-600 flex items-center gap-2 font-semibold hover:gap-3 transition-all">
                    Register
                    <FiArrowRight />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
            ANNOUNCEMENT
      ========================== */}

      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-5 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-emerald-900 p-8 lg:p-14">
            <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-teal-500/20 blur-3xl" />

            <div className="relative flex flex-col lg:flex-row justify-between items-center gap-10">
              <div className="flex flex-col lg:flex-row items-center gap-8 text-center lg:text-left">
                <div className="w-24 h-24 rounded-3xl bg-white/10 backdrop-blur flex items-center justify-center text-5xl">
                  ❤️
                </div>

                <div>
                  <h2 className="text-4xl font-bold text-white mb-4">
                    Member Support Fund
                  </h2>

                  <p className="text-emerald-100 max-w-2xl leading-8 text-lg">
                    Our community support initiative is now open for
                    applications. We are here to support our members during
                    challenging times.
                  </p>
                </div>
              </div>

              <button className="bg-teal-400 hover:bg-teal-500 text-emerald-950 font-semibold px-8 py-4 rounded-xl transition">
                Learn More
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
