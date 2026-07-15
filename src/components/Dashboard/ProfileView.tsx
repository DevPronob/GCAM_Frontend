import React from "react";

export default function ProfileView({
  profileData,
  setProfileData,
  onSave,
}: any) {
  return (
    <section className="bg-white/80 backdrop-blur-md border border-slate-200/50 p-8 rounded-2xl shadow-sm space-y-8">
      <div className="flex items-center justify-between gap-4 flex-wrap">
        <div>
          <h2 className="text-2xl font-bold text-[#003527]">
            Personal Profile
          </h2>
          <p className="text-sm text-[#404944]">
            Update your account information and privacy settings.
          </p>
        </div>
        <button
          onClick={onSave}
          className="px-6 py-2.5 bg-[#003527] text-white rounded-xl font-bold hover:opacity-90 shadow-md active:scale-95"
        >
          Save Changes
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-6">
        {Object.keys(profileData).map((key) => (
          <div key={key} className="space-y-2">
            <label className="text-xs font-bold text-[#707974] capitalize">
              {key.replace(/^\w/, (c) => c.toUpperCase())}
            </label>
            <input
              className="w-full rounded-xl border-slate-200 focus:border-teal-500 focus:ring focus:ring-teal-200/50 transition-all"
              type="text"
              value={profileData[key]}
              onChange={(e) =>
                setProfileData({ ...profileData, [key]: e.target.value })
              }
            />
          </div>
        ))}
      </div>
    </section>
  );
}
