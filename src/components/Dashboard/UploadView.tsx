import React from "react";

export default function UploadView({
  uploadedPhotos,
  onUploadSimulation,
}: any) {
  return (
    <section className="bg-white/80 backdrop-blur-md border border-slate-200/50 p-8 rounded-2xl shadow-sm space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-[#003527]">
          Photo Upload Portal
        </h2>
        <p className="text-sm text-[#404944]">
          Contribute to our community gallery.
        </p>
      </div>
      <div
        onClick={onUploadSimulation}
        className="border-2 border-dashed border-slate-200 rounded-2xl p-12 flex flex-col items-center justify-center bg-slate-50/50 hover:bg-slate-100/50 cursor-pointer"
      >
        <span className="text-4xl mb-4">📤</span>
        <button className="px-6 py-2 border-2 border-teal-500 text-teal-600 font-bold rounded-xl">
          Select Files
        </button>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4">
        {uploadedPhotos.map((url, idx) => (
          <div
            key={idx}
            className="aspect-square rounded-xl overflow-hidden border border-slate-200"
          >
            <img className="h-full w-full object-cover" src={url} alt="" />
          </div>
        ))}
      </div>
    </section>
  );
}
