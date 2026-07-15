import React from "react";

export default function DirectoryView({
  searchQuery,
  setSearchQuery,
  filteredDirectory,
}: any) {
  return (
    <section className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold text-[#003527]">
            Member Directory
          </h2>
          <p className="text-sm text-[#404944]">
            Connect with your community in Michigan.
          </p>
        </div>
        <div className="relative max-w-sm w-full">
          <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            🔍
          </span>
          <input
            className="w-full pl-10 pr-4 py-2.5 rounded-full border-slate-200 focus:ring focus:ring-teal-200/50 focus:border-teal-500"
            placeholder="Search by name or profession..."
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
        {filteredDirectory.length > 0 ? (
          filteredDirectory.map((member) => (
            <div
              key={member.id}
              className="bg-white/80 border border-slate-200/50 p-4 rounded-2xl shadow-sm hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  className="h-16 w-16 rounded-full object-cover border border-slate-100 shadow-inner"
                  src={member.avatar}
                  alt={member.name}
                />
                <div className="overflow-hidden">
                  <h4 className="font-bold text-[#003527] truncate">
                    {member.name}
                  </h4>
                  <p className="text-xs text-[#707974] truncate">
                    {member.role}
                  </p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2 mb-4">
                <span className="px-2 py-1 bg-[#86f2e4]/30 text-[#006f66] text-[10px] font-bold rounded uppercase tracking-wider">
                  {member.chapter}
                </span>
                <span className="px-2 py-1 bg-[#ffdbca] text-[#733100] text-[10px] font-bold rounded uppercase tracking-wider">
                  {member.tag}
                </span>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() =>
                    alert(`Profile for ${member.name} is coming soon.`)
                  }
                  className="flex-1 py-1.5 text-xs font-semibold border border-slate-200 rounded-lg hover:bg-slate-50"
                >
                  View Profile
                </button>
                <a
                  href={`mailto:${member.email}`}
                  className="p-1.5 text-teal-600 bg-teal-50 rounded-lg hover:bg-teal-100 flex items-center justify-center"
                >
                  ✉
                </a>
              </div>
            </div>
          ))
        ) : (
          <div className="col-span-full py-12 text-center text-slate-400 font-semibold">
            No matching records found across Michigan branches.
          </div>
        )}
      </div>
    </section>
  );
}
