import { Link } from "react-router-dom";
import { Mail, Share2, Send } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 bg-slate-50">
      <div className="mx-auto grid max-w-7xl gap-10 px-5 py-12 sm:px-6 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
        {/* Brand */}
        <div>
          <Link to="/" className="text-2xl font-bold text-emerald-900">
            GCAM Portal
          </Link>

          <p className="mt-4 leading-relaxed text-gray-600">
            Uniting the Greater Cumilla community across Michigan through
            heritage, service, and togetherness.
          </p>

          <div className="mt-6 flex gap-3">
            <Link
              to="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-emerald-900 transition hover:bg-emerald-800 hover:text-white"
            >
              <Share2 size={18} />
            </Link>

            <Link
              to="#"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-gray-200 text-emerald-900 transition hover:bg-emerald-800 hover:text-white"
            >
              <Mail size={18} />
            </Link>
          </div>
        </div>

        {/* Organization */}
        <div>
          <h3 className="mb-5 font-bold text-emerald-900">Organization</h3>

          <ul className="space-y-3 text-gray-600">
            <li>
              <Link to="/history" className="hover:text-emerald-700">
                History
              </Link>
            </li>

            <li>
              <Link to="/leadership" className="hover:text-emerald-700">
                Leadership
              </Link>
            </li>

            <li>
              <Link to="/contact" className="hover:text-emerald-700">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        {/* Community */}
        <div>
          <h3 className="mb-5 font-bold text-emerald-900">Community</h3>

          <ul className="space-y-3 text-gray-600">
            <li>
              <Link to="/donations" className="hover:text-emerald-700">
                Donations
              </Link>
            </li>

            <li>
              <Link to="/events" className="hover:text-emerald-700">
                Events Calendar
              </Link>
            </li>

            <li>
              <Link to="/members" className="hover:text-emerald-700">
                Member Directory
              </Link>
            </li>
          </ul>
        </div>

        {/* Newsletter */}
        <div>
          <h3 className="mb-5 font-bold text-emerald-900">Newsletter</h3>

          <p className="mb-4 text-gray-600">
            Stay updated with community news and events.
          </p>

          <div className="flex">
            <input
              type="email"
              placeholder="Email address"
              className="w-full rounded-l-lg border border-gray-300 px-4 py-3 outline-none focus:border-emerald-600"
            />

            <button className="flex items-center justify-center rounded-r-lg bg-emerald-800 px-4 text-white transition hover:bg-emerald-900">
              <Send size={18} />
            </button>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-gray-200">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-sm text-gray-500 md:flex-row lg:px-8">
          <p>
            © 2026 Greater Cumilla Association of Michigan. Digital Heritage
            Initiative.
          </p>

          <div className="flex gap-6">
            <Link to="/privacy" className="hover:text-emerald-700">
              Privacy Policy
            </Link>

            <Link to="/terms" className="hover:text-emerald-700">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
