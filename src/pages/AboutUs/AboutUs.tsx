import React from "react";

// Inline Custom SVG Components replacing the Material Design Icon fonts
const VisibilityIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      d="M2.036 12.322a1.012 1.012 0 0 1 0-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178Z"
    />
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M15 12a3 3 0 1 1-6 0 3 3 0 0 1 6 0Z"
    />
  </svg>
);

const RocketIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      d="M15.59 14.37a6 6 0 0 1-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 0 0 6.16-12.12A14.98 14.98 0 0 0 9.631 8.41m5.96 5.96a14.926 14.926 0 0 1-5.841 2.58m-.119-8.54a6 6 0 0 0-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 0 0-2.58 5.84m2.699-2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 0 1-2.448-2.448 14.9 14.9 0 0 1 .06-.312m-2.24 2.39a4.493 4.493 0 0 0-1.757 4.306 4.493 4.493 0 0 0 4.306-1.758M16.5 9a1.5 1.5 0 1 1-3 0 1.5 1.5 0 0 1 3 0Z"
    />
  </svg>
);

const CheckCircleIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path
      fillRule="evenodd"
      d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12Zm13.36-1.814a.75.75 0 1 0-1.22-.872l-3.236 4.53L9.53 12.22a.75.75 0 0 0-1.06 1.06l2.25 2.25a.75.75 0 0 0 1.14-.094l3.75-5.25Z"
      clipRule="evenodd"
    />
  </svg>
);

const HubIcon = (props: React.SVGProps<SVGSVGElement>) => (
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

const EmailIcon = (props: React.SVGProps<SVGSVGElement>) => (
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

const UserIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z"
    />
  </svg>
);

const FacebookBrandIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="currentColor"
    viewBox="0 0 24 24"
    {...props}
  >
    <path d="M22 12c0-5.523-4.477-10-10-10S2 6.477 2 12c0 4.991 3.657 9.128 8.438 9.878v-6.987h-2.54V12h2.54V9.797c0-2.506 1.492-3.89 3.777-3.89 1.094 0 2.238.195 2.238.195v2.46h-1.26c-1.243 0-1.63.771-1.63 1.562V12h2.773l-.443 2.89h-2.33v6.988C18.343 21.128 22 16.991 22 12z" />
  </svg>
);

const LinkIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      d="M13.19 8.688a4.5 4.5 0 0 1 1.242 7.244l-4.5 4.5a4.5 4.5 0 0 1-6.364-6.364l1.757-1.757m13.35-.622 1.757-1.757a4.5 4.5 0 0 0-6.364-6.364l-4.5 4.5a4.5 4.5 0 0 0 1.242 7.244"
    />
  </svg>
);

const HomeIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      d="m2.25 12 8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25"
    />
  </svg>
);

const CalendarIcon = (props: React.SVGProps<SVGSVGElement>) => (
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
      d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25m-18 0A2.25 2.25 0 0 0 5.25 21h13.5A2.25 2.25 0 0 0 21 18.75m-18 0v-7.5A2.25 2.25 0 0 1 5.25 9h13.5A2.25 2.25 0 0 1 21 11.25v7.5m-9-6h.008v.008H12v-.008ZM12 15h.008v.008H12V15Zm0 2.25h.008v.008H12v-.008ZM9.75 15h.008v.008H9.75V15Zm0 2.25h.008v.008H9.75v-.008ZM7.5 15h.008v.008H7.5V15Zm0 2.25h.008v.008H7.5v-.008Zm6.75-4.5h.008v.008h-.008v-.008Zm0 2.25h.008v.008h-.008V15Zm0 2.25h.008v.008h-.008v-.008Zm2.25-4.5h.008v.008H16.5v-.008Zm0 2.25h.008v.008H16.5V15Z"
    />
  </svg>
);

const GroupsIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="currentColor"
    {...props}
  >
    <path d="M4.5 6.375a4.125 4.125 0 1 1 8.25 0 4.125 4.125 0 0 1-8.25 0ZM14.25 8.625a3.375 3.375 0 1 1 6.75 0 3.375 3.375 0 0 1-6.75 0ZM1.5 19.125a7.125 7.125 0 0 1 14.25 0v.003l-.001.119a.75.75 0 0 1-.363.63 13.067 13.067 0 0 1-6.761 1.873c-2.472 0-4.786-.684-6.76-1.873a.75.75 0 0 1-.364-.63l-.001-.122ZM17.25 19.128l-.001.144a2.25 2.25 0 0 1-.233.96 10.088 10.088 0 0 0 5.06-1.01.75.75 0 0 0 .424-.674v-.003a5.625 5.625 0 0 0-5.25-5.607v6.19ZM16.5 14.25a5.625 5.625 0 0 0-5.25-5.607v6.19h5.25Z" />
  </svg>
);

const About: React.FC = () => {
  return (
    <div className="bg-[#faf8ff] text-[#131b2e] min-h-screen font-sans antialiased">
      {/* TopNavBar */}

      <main className="max-w-7xl mx-auto px-6 py-12 space-y-24">
        {/* Hero Section: History */}
        <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <span className="inline-block px-3 py-1 bg-[#86f2e4] text-[#006f66] text-[14px] font-semibold rounded-full">
              Our Heritage
            </span>
            <h1 className="text-[48px] font-extrabold tracking-tight text-[#003527] leading-[1.2]">
              History of the Cumilla Community
            </h1>
            <p className="text-[18px] text-[#404944] leading-relaxed">
              Tracing its roots to the fertile plains of the Meghna river, the
              Cumilla community has long been a bastion of education, culture,
              and resilience in Bangladesh. Our journey to Michigan began as a
              vision to preserve this rich heritage while embracing the
              innovative spirit of the American Midwest.
            </p>
            <p className="text-[16px] text-[#404944]/80 leading-relaxed">
              From the ancient Shalban Vihara to the bustling tech hubs of
              Detroit, our people carry a legacy of intellectual curiosity and
              communal harmony that continues to thrive across generations.
            </p>
          </div>
          <div className="relative group">
            <div className="absolute -inset-4 bg-teal-500/10 rounded-2xl blur-2xl group-hover:bg-teal-500/20 transition-all duration-500"></div>
            <img
              alt="Historic Cumilla Architecture"
              className="relative w-full aspect-[4/3] object-cover rounded-2xl shadow-xl border border-white/20"
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAwVmEfMWdilz1zOzIkpTedR7jx2lXKNHWBp0N7zwwa10uhR-cdI_oGUfVvbBeB-Ga1dGmokZN2728JdgFYP1f7_Gn3r1UyZTzrPcM3aqbmL1zk9zHt4Zi1SCJYuj7cbA8HcOUo7G2r4yB3mTOFxaJ-VXIPTvjsPRGyaNaQNUz24XftOzcwgHz27jI0DlFGbXj1XVN2jT5B8-3BBVBNd2CjkMlEsnowZD-FNzaZy5RTYUDhBxgB0fC-bN8fWklK4gEdEKNQr53pchE"
            />
          </div>
        </section>

        {/* Mission & Vision: Bento Grid Layout */}
        <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="md:col-span-2 bg-[#064e3b] text-[#80bea6] p-10 rounded-3xl flex flex-col justify-between relative overflow-hidden">
            <div className="relative z-10 space-y-4">
              <VisibilityIcon className="h-10 w-10 text-[#80bea6]" />
              <h2 className="text-[36px] font-bold text-white tracking-tight">
                Our Vision
              </h2>
              <p className="text-[18px] text-white/90 max-w-xl leading-relaxed">
                To be the premier cultural anchor for the Cumilla diaspora in
                Michigan, fostering a vibrant, unified community where heritage
                meets progress and every member finds a sense of belonging.
              </p>
            </div>
            <div className="absolute -right-20 -bottom-20 w-80 h-80 bg-teal-400/20 rounded-full blur-[80px]"></div>
          </div>

          <div className="bg-white border border-slate-200 p-8 rounded-3xl flex flex-col justify-between shadow-sm hover:shadow-md transition-shadow">
            <div className="space-y-4">
              <RocketIcon className="h-10 w-10 text-teal-600" />
              <h3 className="text-[24px] font-semibold text-[#003527]">
                The Mission
              </h3>
              <p className="text-[16px] text-[#404944] leading-relaxed">
                Empowering Michigan's Cumilla residents through cultural
                exchange, educational initiatives, and social support
                frameworks.
              </p>
            </div>
          </div>

          <div className="bg-[#f2f3ff] p-8 rounded-3xl flex items-center justify-center border border-slate-200/50 group">
            <div className="text-center space-y-2">
              <div className="text-[48px] font-extrabold text-teal-600 group-hover:scale-110 transition-transform">
                1.2k+
              </div>
              <div className="text-[14px] font-semibold uppercase tracking-widest text-[#404944]">
                Active Members
              </div>
            </div>
          </div>

          <div className="bg-[#86f2e4]/30 p-8 rounded-3xl flex flex-col justify-center space-y-4 border border-teal-100">
            <h3 className="text-[24px] font-semibold text-[#006a61]">
              Core Values
            </h3>
            <ul className="space-y-3">
              <li className="flex items-center gap-3">
                <CheckCircleIcon className="h-5 w-5 text-teal-600" />
                <span className="text-[16px] font-semibold text-[#003527]">
                  Inclusivity
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircleIcon className="h-5 w-5 text-teal-600" />
                <span className="text-[16px] font-semibold text-[#003527]">
                  Education
                </span>
              </li>
              <li className="flex items-center gap-3">
                <CheckCircleIcon className="h-5 w-5 text-teal-600" />
                <span className="text-[16px] font-semibold text-[#003527]">
                  Heritage
                </span>
              </li>
            </ul>
          </div>

          <div className="bg-white border border-slate-200 p-8 rounded-3xl flex flex-col justify-between shadow-sm overflow-hidden relative">
            <div className="relative z-10 space-y-4">
              <h3 className="text-[24px] font-semibold text-[#003527]">
                Community Impact
              </h3>
              <p className="text-[16px] text-[#404944] leading-relaxed">
                Supporting 20+ local heritage events annually across Michigan
                cities.
              </p>
            </div>
            <div className="absolute -right-4 -bottom-4 opacity-10 text-slate-400">
              <HubIcon className="h-28 w-28" />
            </div>
          </div>
        </section>

        {/* Leadership Team Grid */}
        <section className="space-y-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-[36px] font-bold text-[#003527] tracking-tight">
              Leadership Team
            </h2>
            <p className="text-[18px] text-[#404944]">
              Dedicated volunteers and community leaders working together to
              build a stronger legacy for the Cumilla community in Michigan.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Leader Card 1 */}
            <div className="group">
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="aspect-square overflow-hidden">
                  <img
                    alt="President"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDjxmzpxzsh0czqLrqHHFCzthTRZ_gKNdN8ZLUVM-_kdxs1EG8_7hB9-ZwZejJk8zwejoeoP2LiRk_pMqHAPpeDAl2xe8NQ7OAngXmbqRGXXvHp9DN7bxr8Dk-mtHNd_ui1vGD_pJpKB39y0pI-L8LyNeqcanxLYDAGwDy54nbqs9J0SrgI-p_oFVY-5oImaCvOpSixfUlxRx_808sQ5QyzNWL_dBbohr7zwgiG2Tb5JsYnSRr8PzMfQ72cWOYsawcRWN-uuqAvHqU"
                  />
                </div>
                <div className="p-6 text-center space-y-1">
                  <h4 className="text-[24px] font-semibold text-[#003527]">
                    Dr. Rahman Chowdhury
                  </h4>
                  <p className="text-teal-600 font-semibold text-[14px] uppercase tracking-wider">
                    President
                  </p>
                  <div className="pt-4 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EmailIcon className="h-5 w-5 text-[#404944] cursor-pointer hover:text-teal-600" />
                    <UserIcon className="h-5 w-5 text-[#404944] cursor-pointer hover:text-teal-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Leader Card 2 */}
            <div className="group">
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="aspect-square overflow-hidden">
                  <img
                    alt="General Secretary"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDXyQw8eFxr-_ZqfG7yAdP1eJt31--pUX6aEXL1090PLsScuQ1pkE3rXH86jX1gHcfaDOQsiFMpuaIHmZeefo2YClihKTdMbQ5phE21E7PgFL3nK_LMe-DvhFCeMIsh5I_svs6GXeI1fzM9qxv87PERfaxTyOnZB8ypizgxS-oyQ1gt1fwQh5Iip7CkhHpsf1NKnSej_QygF-syqBW81-IGiic2YUICZ2sw3uaDK7vyiScuiEwPCbOCwAl2alTCB3KkcSjYXSaMzAI"
                  />
                </div>
                <div className="p-6 text-center space-y-1">
                  <h4 className="text-[24px] font-semibold text-[#003527]">
                    Farhana Ahmed
                  </h4>
                  <p className="text-teal-600 font-semibold text-[14px] uppercase tracking-wider">
                    General Secretary
                  </p>
                  <div className="pt-4 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EmailIcon className="h-5 w-5 text-[#404944] cursor-pointer hover:text-teal-600" />
                    <UserIcon className="h-5 w-5 text-[#404944] cursor-pointer hover:text-teal-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Leader Card 3 */}
            <div className="group">
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="aspect-square overflow-hidden">
                  <img
                    alt="Treasurer"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuBSQ5xEZPWAnLw0WvqD9GwUXBlhqVg7jXJapH6MlyHijOouqQJsEKD0SADlPBtmSQIk2y8VvdLZ86ZNcURyh3UpUXhTaq8Hpw6v7mu2HdZBTTkJvCBFgSFo-QY0IZ67SF-oMySw9jQrV0ErBU0HUONqHq0F88ytGy895Px9mJsOrYKJnsQig2_S9zSrC21BGTZ9vPLJtBPFi2UgJob_aVUWGO5HK2MJdIgORkIKhPjqN9JfOUAqi5tkx4YyjSwX3DlExqnmnA9coGY"
                  />
                </div>
                <div className="p-6 text-center space-y-1">
                  <h4 className="text-[24px] font-semibold text-[#003527]">
                    Mahmudul Hasan
                  </h4>
                  <p className="text-teal-600 font-semibold text-[14px] uppercase tracking-wider">
                    Treasurer
                  </p>
                  <div className="pt-4 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EmailIcon className="h-5 w-5 text-[#404944] cursor-pointer hover:text-teal-600" />
                    <UserIcon className="h-5 w-5 text-[#404944] cursor-pointer hover:text-teal-600" />
                  </div>
                </div>
              </div>
            </div>

            {/* Leader Card 4 */}
            <div className="group">
              <div className="bg-white rounded-2xl overflow-hidden border border-slate-200 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:shadow-xl">
                <div className="aspect-square overflow-hidden">
                  <img
                    alt="Cultural Secretary"
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuB0jJ_cD1s7nkQPbaIuD1KsBtWT1NtfEPlVZzLXgTZVJk86l1FLlypOtIUBHpeWiGUB6fWjX8tpwecRuQL7ofNWpcvHAl2ZdFtdeyyj8YtdBoG8AvxulWICjhvn4xyl4HSuAz-cr8qWPU_wIJy6-8iONP9yzMNF4MmdX_I3TQZJIcAh4qILx-EE7aK00BWNaBU-rM-bm7b3-hWfr4PkRouGHwnPTZIY6CRenKRQQs5JlqQ_4836TXomJ1HeKHwJQKuzkpbagUhnUhA"
                  />
                </div>
                <div className="p-6 text-center space-y-1">
                  <h4 className="text-[24px] font-semibold text-[#003527]">
                    Nabila Islam
                  </h4>
                  <p className="text-teal-600 font-semibold text-[14px] uppercase tracking-wider">
                    Cultural Secretary
                  </p>
                  <div className="pt-4 flex justify-center space-x-3 opacity-0 group-hover:opacity-100 transition-opacity">
                    <EmailIcon className="h-5 w-5 text-[#404944] cursor-pointer hover:text-teal-600" />
                    <UserIcon className="h-5 w-5 text-[#404944] cursor-pointer hover:text-teal-600" />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="bg-[#eaedff] rounded-3xl p-12 text-center space-y-8 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none flex justify-around items-center px-4">
            <GroupsIcon className="h-32 w-32 text-slate-900" />
            <HubIcon className="h-32 w-32 text-slate-900" />
          </div>
          <div className="relative z-10 max-w-2xl mx-auto space-y-6">
            <h2 className="text-[36px] font-bold text-[#003527] tracking-tight">
              Join Our Journey
            </h2>
            <p className="text-[18px] text-[#404944]">
              Whether you want to volunteer, attend events, or lead a new
              initiative, there’s a place for you in GCAM.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="px-8 py-3 bg-[#003527] text-white rounded-xl font-bold hover:bg-[#003527]/90 transition-all active:scale-95 shadow-lg">
                Become a Member
              </button>
              <button className="px-8 py-3 border-2 border-[#003527] text-[#003527] rounded-xl font-bold hover:bg-[#003527]/5 transition-all active:scale-95">
                Contact Board
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}

      {/* BottomNavBar (Mobile only) */}
    </div>
  );
};

export default About;
