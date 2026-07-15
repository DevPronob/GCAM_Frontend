import React from "react";
export const INITIAL_DIRECTORY = [
  {
    id: 1,
    name: "Dr. Mohammad Zaman",
    role: "Software Engineer at Ford",
    chapter: "Detroit Chapter",
    tag: "Ex-Exec Board",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuDkOI4aSBWk6eJYFYTpm_L0E3UxDoTcL_YawA4YZls-WW2_H9hyTj1bY1J2R_Th8DMHu4a5K4jy39lRPze5tD3WqWEp_8qSDp2JyGG9hmjZ-tNWurTCisrodjR4rlgucjH6uYEi3n0gtnMQ02eKAIroC0TwAIdU1LlxTtSlAZhf-4tC4hNJJkRT9H60c7HvLX8nf09OvnP9PQqM6hOa_0rOZMYRv8l8hxGQBea8oBXqmYBQ_rUw7EAmzJxpStcRtpGXiyswp1s6kIs",
    email: "zaman.ford@gmail.com",
  },
  {
    id: 2,
    name: "Nusrat Jahan",
    role: "University of Michigan Professor",
    chapter: "Ann Arbor",
    tag: "Education Lead",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuBsuvV5UvvlRdP6h0K7oseqk59C63pOrQpIw19_U7p2suqD8CKGJphR-FVtkGDu93UOcI6h9cAyqAo0YSbV5hhuaT-Zy1zAGImZReEUM4qvyf_gJAAPfBSCq1eF9SdEDf3oZ6pRuQEkWSlPX3SQc1x9fJ8GkHpv34pCJGFm4wPfumIMsHGmq9T0lntn2Af5lNuMOoSsUfk4xoc9pjef37miWvrr9Ky39mBCEX5P6dbvLKQd3udwrMv_D3iRVZ8_4aK8wd4Mv7lWRhA",
    email: "nusrat.j@umich.edu",
  },
  {
    id: 3,
    name: "Fahim Ahmed",
    role: "Real Estate Consultant",
    chapter: "Troy Area",
    tag: "Youth Mentor",
    avatar:
      "https://lh3.googleusercontent.com/aida-public/AB6AXuA6j5mfVWIEgr6ztF4Mbhjr-Jw8Y1dH3HfjhAlAMhFx_pDynYYAGlHR4foi_T9DWfldX037yOJuUhLxkRw58IwWy2PHahdKu3yZAASrOPuOPSLo2XNclXHq6VkurNCgZMcWugjW7RP44u3WxfyPNC2Ny8SJVgVEzbj4T1ARRgi0bUpZycqTq5AwmFMfIv8con_S3pgOaJ5OIiWFkIgYj95S5a0tBp5tB_bZM5W22uSUzWw7Qpg-qNyas242JlIzd1bXz6HtEKpiiYI",
    email: "fahim.realty@outlook.com",
  },
];

export const INITIAL_TRANSACTIONS = [
  {
    id: "TXN-9081",
    date: "2024-05-12",
    type: "Iftar Program 2024 Donation",
    amount: "$500.00",
    status: "Completed",
  },
  {
    id: "TXN-7652",
    date: "2023-08-19",
    type: "Annual Picnic Fund",
    amount: "$250.00",
    status: "Completed",
  },
  {
    id: "TXN-1209",
    date: "2021-08-01",
    type: "Lifetime Membership Enrollment",
    amount: "$1,700.00",
    status: "Completed",
  },
];

export default function DashboardView({ setActiveTab }: any) {
  return (
    <>
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white/80 backdrop-blur-md border border-slate-200/50 p-6 rounded-2xl shadow-sm border-l-4 border-teal-500 space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-[#707974] uppercase tracking-wider">
                Membership Status
              </p>
              <h3 className="text-2xl font-bold text-[#064e3b] mt-1">
                Lifetime Member
              </h3>
            </div>
            <span className="bg-teal-50 text-teal-600 p-2 rounded-xl text-lg">
              ✓
            </span>
          </div>
          <div className="flex items-center gap-2 text-slate-500 text-sm">
            <span>🕒 Since August 2021</span>
          </div>
          <div className="w-full bg-slate-100 rounded-full h-2">
            <div className="bg-teal-500 h-2 rounded-full w-full"></div>
          </div>
        </div>

        <div className="bg-white/80 backdrop-blur-md border border-slate-200/50 p-6 rounded-2xl shadow-sm space-y-4">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-xs font-bold text-[#707974] uppercase tracking-wider">
                Total Contributions
              </p>
              <h3 className="text-2xl font-bold text-[#064e3b] mt-1">
                $2,450.00
              </h3>
            </div>
            <span className="bg-[#ffdbca] text-[#733100] p-2 rounded-xl text-lg">
              ❤
            </span>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex justify-between items-center">
              <span className="text-slate-600">Annual Picnic Fund</span>
              <span className="font-bold">$250</span>
            </div>
            <button
              onClick={() => setActiveTab("transactions")}
              className="text-teal-600 text-xs font-bold flex items-center gap-1 hover:underline pt-2"
            >
              View Full Receipt History →
            </button>
          </div>
        </div>
      </section>

      <section className="bg-white/80 backdrop-blur-md border border-slate-200/50 rounded-2xl p-6 shadow-sm space-y-4">
        <div className="flex justify-between items-center">
          <div>
            <h3 className="text-lg font-bold text-[#003527]">
              Community Connections
            </h3>
            <p className="text-xs text-[#707974]">
              Quick look into recent active profiles in Michigan.
            </p>
          </div>
          <button
            onClick={() => setActiveTab("directory")}
            className="text-xs font-bold bg-[#003527] text-white px-3 py-1.5 rounded-lg"
          >
            View All Directory
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {INITIAL_DIRECTORY.slice(0, 3).map((m) => (
            <div
              key={m.id}
              className="p-3 bg-slate-50 rounded-xl flex items-center gap-3"
            >
              <img
                className="w-10 h-10 rounded-full object-cover"
                src={m.avatar}
                alt=""
              />
              <div className="overflow-hidden">
                <p className="text-xs font-bold truncate">{m.name}</p>
                <p className="text-[10px] text-slate-500 truncate">{m.role}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
