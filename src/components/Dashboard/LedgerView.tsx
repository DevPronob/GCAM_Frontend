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

export default function LedgerView() {
  return (
    <section className="bg-white/80 backdrop-blur-md border border-slate-200/50 rounded-2xl p-6 shadow-sm space-y-4">
      <h2 className="text-2xl font-bold text-[#003527]">Transaction Ledger</h2>
      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="border-b border-slate-200 text-xs font-bold text-[#707974] bg-slate-50">
              <th className="p-3">Reference ID</th>
              <th className="p-3">Context</th>
              <th className="p-3">Amount</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-slate-100">
            {INITIAL_TRANSACTIONS.map((txn) => (
              <tr key={txn.id}>
                <td className="p-3 font-mono text-xs">{txn.id}</td>
                <td className="p-3 font-semibold">{txn.type}</td>
                <td className="p-3 font-bold text-teal-600">{txn.amount}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
