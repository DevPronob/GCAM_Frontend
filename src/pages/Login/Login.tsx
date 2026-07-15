import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { API_BASE_URL } from "../../config";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  // If already logged in, redirect to dashboard
  useEffect(() => {
    const token = localStorage.getItem("admin_token");
    if (token) {
      navigate("/dashboard");
    }
  }, [navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!email || !password) {
      setError("Please fill in all administrative credentials.");
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(`${API_BASE_URL}/auth/admin/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        credentials: "include",
        body: JSON.stringify({ email, password }),
      });

      let data;
      try {
        data = await response.json();
      } catch {
        throw new Error("The admin backend returned an invalid response.");
      }

      if (!response.ok || !data.success) {
        throw new Error(data.message || "Invalid administrative credentials.");
      }

      // Save token and admin email
      localStorage.setItem("admin_token", data.data.accessToken);
      localStorage.setItem("admin_email", email);

      // Redirect to dashboard
      navigate("/dashboard");
    } catch (err: unknown) {
      const message =
        err instanceof Error
          ? err.message
          : "Invalid administrative credentials.";

      if (message === "Failed to fetch") {
        setError(
          "Unable to reach the admin backend. Start the backend service and confirm the API URL.",
        );
        return;
      }

      setError(message || "Invalid administrative credentials.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-[#faf8ff] font-sans antialiased text-[#131b2e] min-h-screen flex flex-col selection:bg-[#89f5e7]">
      {/* Dynamic Ambient Background Blur Elements */}
      <div className="flex-grow flex items-center justify-center relative overflow-hidden px-4 py-20">
        <div className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-5%] w-[40%] h-[60%] rounded-full bg-[#064e3b]/10 blur-[120px]"></div>
          <div className="absolute bottom-[-10%] right-[-5%] w-[40%] h-[60%] rounded-full bg-[#86f2e4]/20 blur-[120px]"></div>
        </div>

        {/* Login Box Container */}
        <div className="w-full max-w-md z-10">
          <div className="flex flex-col items-center mb-8">
            <div className="flex items-center gap-2 mb-2">
              <span className="material-symbols-outlined text-[#003527] text-4xl">
                🛡️
              </span>
              <span className="font-sans text-2xl font-bold text-[#003527] tracking-tight">
                GCAM Portal
              </span>
            </div>
            <p className="text-[#404944] text-sm font-semibold text-red-600 uppercase tracking-wider">
              🛡️ RESTRICTED ADMIN ACCESS
            </p>
          </div>

          <main className="bg-white/80 backdrop-blur-xl border border-[#bfc9c3]/30 rounded-xl shadow-xl p-8 md:p-10">
            <div className="mb-8">
              <h1 className="text-2xl font-bold text-[#131b2e] mb-2">
                Admin Login
              </h1>
              <p className="text-[#404944] text-sm">
                Sign in with your authorized credentials.
              </p>
            </div>

            {/* Error Banner */}
            {error && (
              <div className="mb-6 p-4 bg-red-50 border-l-4 border-[#ba1a1a] text-[#ba1a1a] text-sm font-medium rounded-r-lg flex items-center gap-2 animate-fadeIn">
                <span className="text-lg">⚠</span>
                <span>{error}</span>
              </div>
            )}

            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Email Input Row */}
              <div className="space-y-2">
                <label
                  className="text-sm font-semibold text-[#404944] block"
                  htmlFor="email"
                >
                  Admin Email Address
                </label>
                <div className="relative group">
                  <input
                    className="w-full pl-4 pr-4 py-3 rounded-lg border border-[#bfc9c3] bg-white focus:ring-2 focus:ring-[#006a61]/20 focus:border-[#006a61] transition-all outline-none text-sm"
                    id="email"
                    type="email"
                    placeholder="admin@gcam.org"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    disabled={isLoading}
                  />
                </div>
              </div>

              {/* Password Input Row */}
              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label
                    className="text-sm font-semibold text-[#404944] block"
                    htmlFor="password"
                  >
                    Password
                  </label>
                  <a
                    className="text-sm font-semibold text-[#006a61] hover:underline underline-offset-4 transition-all"
                    href="#forgot"
                    onClick={(e) => {
                      e.preventDefault();
                      alert(
                        "Please contact the primary system administrator to reset credentials.",
                      );
                    }}
                  >
                    Forgot Password?
                  </a>
                </div>
                <div className="relative group">
                  <input
                    className="w-full pl-4 pr-10 py-3 rounded-lg border border-[#bfc9c3] bg-white focus:ring-2 focus:ring-[#006a61]/20 focus:border-[#006a61] transition-all outline-none text-sm"
                    id="password"
                    type={showPassword ? "text" : "password"}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    disabled={isLoading}
                  />
                  <button
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#707974] hover:text-[#131b2e] transition-colors"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span>{showPassword ? "👁️" : "🙈"}</span>
                  </button>
                </div>
              </div>

              {/* Submit CTA */}
              <button
                className="w-full bg-[#003527] text-white py-3.5 rounded-lg font-semibold hover:opacity-90 active:scale-95 transition-all shadow-md mt-4 flex items-center justify-center gap-2 disabled:opacity-50"
                type="submit"
                disabled={isLoading}
              >
                {isLoading
                  ? "Verifying Permissions..."
                  : "Authenticate Secure Session"}
              </button>
            </form>
          </main>
        </div>
      </div>

      {/* Global Security Footer */}
      <footer className="bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto py-8 px-4 md:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <div className="flex flex-col items-center md:items-start gap-1">
            <span className="text-sm font-bold text-emerald-950">
              GCAM Control Center
            </span>
            <p>
              © 2026 Greater Cumilla Association of Michigan. Monitored
              Environment.
            </p>
          </div>
          <div className="flex gap-6">
            <span className="font-medium text-slate-400">
              System Status: Operational
            </span>
          </div>
        </div>
      </footer>
    </div>
  );
}
