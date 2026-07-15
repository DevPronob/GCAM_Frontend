import React, { useState } from "react";
import { Mail, Phone, MapPin, Send } from "lucide-react";
import toast, { Toaster } from "react-hot-toast";
import { API_BASE_URL } from "../../config";

// Custom SVGs for brand icons matching Lucide's 24x24 grid structure
const FacebookIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
  </svg>
);

const TwitterIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
  </svg>
);

const YoutubeIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    {...props}
  >
    <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17z" />
    <polygon points="10 15 15 12 10 9" />
  </svg>
);

const socialLinks = [
  {
    Icon: FacebookIcon,
    href: "https://facebook.com",
    color: "text-blue-600",
  },
  {
    Icon: TwitterIcon,
    href: "https://twitter.com",
    color: "text-sky-500",
  },
  {
    Icon: YoutubeIcon,
    href: "https://youtube.com",
    color: "text-red-500",
  },
];

const Contact: React.FC = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !email || !message) {
      toast.error("Please fill in all required fields.");
      return;
    }
    try {
      setLoading(true);
      const res = await fetch(`${API_BASE_URL}/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, subject, message }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message);
      toast.success("Message sent! We will get back to you soon.");
      setName("");
      setEmail("");
      setSubject("");
      setMessage("");
    } catch (err: any) {
      toast.error(err.message || "Failed to send message.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 transition-colors">
      <Toaster position="top-center" />
      <div className="bg-gradient-to-br from-teal-800 via-teal-900 to-slate-900 px-4 py-20 text-white text-center">
        <p className="text-teal-300 text-xs font-bold uppercase tracking-widest mb-3">
          Get In Touch
        </p>
        <h1 className="text-4xl md:text-5xl font-black mb-4">Contact GCAM</h1>
        <p className="text-teal-100 text-sm max-w-xl mx-auto leading-relaxed">
          Have a question, want to get involved, or need more information about
          our community? We would love to hear from you.
        </p>
      </div>
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-14">
        <div className="grid lg:grid-cols-3 gap-10">
          <div className="space-y-8">
            <div>
              <h2 className="text-xl font-black text-slate-900 dark:text-white mb-5">
                Contact Information
              </h2>
              <div className="space-y-5">
                {[
                  {
                    Icon: MapPin,
                    color: "text-rose-500",
                    bg: "bg-rose-50 dark:bg-rose-950/30",
                    label: "Address",
                    val: "Detroit Metropolitan Area, MI, USA",
                  },
                  {
                    Icon: Phone,
                    color: "text-teal-500",
                    bg: "bg-teal-50 dark:bg-teal-950/30",
                    label: "Phone",
                    val: "+1 (313) 555-0198",
                  },
                  {
                    Icon: Mail,
                    color: "text-amber-500",
                    bg: "bg-amber-50 dark:bg-amber-950/30",
                    label: "Email",
                    val: "pronobroy3601@gmail.com",
                  },
                ].map(({ Icon, color, bg, label, val }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div
                      className={`h-11 w-11 shrink-0 flex items-center justify-center rounded-xl ${bg}`}
                    >
                      <Icon className={`h-5 w-5 ${color}`} />
                    </div>
                    <div>
                      <p className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                        {label}
                      </p>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white mt-0.5">
                        {val}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                Follow Us
              </h3>
              <div className="flex gap-3">
                {/* Fixed line: Mapping directly from the socialLinks array defined above */}
                {socialLinks.map(({ Icon, href, color }) => (
                  <a
                    key={href}
                    href={href}
                    target="_blank"
                    rel="noreferrer"
                    className="h-10 w-10 flex items-center justify-center rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 hover:border-teal-400 transition-colors"
                  >
                    <Icon className={`h-4 w-4 ${color}`} />
                  </a>
                ))}
              </div>
            </div>
            <div className="bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-2xl p-5">
              <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
                Office Hours
              </h3>
              <div className="space-y-2 text-xs text-slate-500 dark:text-slate-400">
                <div className="flex justify-between">
                  <span>Monday - Friday</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    9 AM - 6 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Saturday</span>
                  <span className="font-semibold text-slate-700 dark:text-slate-200">
                    10 AM - 4 PM
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Sunday</span>
                  <span className="font-semibold text-rose-400">Closed</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-2 bg-white dark:bg-slate-900 border border-slate-200/60 dark:border-slate-800 rounded-3xl shadow-sm p-8">
            <h2 className="text-2xl font-black text-slate-900 dark:text-white mb-1">
              Send a Message
            </h2>
            <p className="text-slate-400 text-sm mb-7">
              We typically reply within 24 hours.
            </p>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <input
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Full name"
                    required
                    className="w-full text-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                    Email <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="email@example.com"
                    required
                    className="w-full text-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
                  />
                </div>
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Subject
                </label>
                <input
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="What is this about?"
                  className="w-full text-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-400 transition"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5">
                  Message <span className="text-rose-400">*</span>
                </label>
                <textarea
                  rows={6}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what is on your mind..."
                  required
                  className="w-full text-sm px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-950 focus:outline-none focus:ring-2 focus:ring-teal-400 transition resize-none"
                />
              </div>
              <button
                type="submit"
                disabled={loading}
                className="flex items-center gap-2 bg-teal-600 hover:bg-teal-700 disabled:bg-teal-400 text-white font-bold px-8 py-3.5 rounded-xl shadow-md transition-colors text-sm"
              >
                <Send className="h-4 w-4" />
                {loading ? "Sending..." : "Send Message"}
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
