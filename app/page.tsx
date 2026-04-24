"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import { User, Lock, Mail, ChevronRight } from "lucide-react";

/**
 * Chess Login Page Component (TypeScript Version)
 * Added "use client" directive to support Next.js App Router Client Components.
 * Added suppressHydrationWarning to handle common Next.js/Browser extension attribute mismatches.
 */

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"login" | "signup">("login");
  const [formData, setFormData] = useState({
    username: "",
    password: "",
    email: "",
    rememberMe: false,
  });
  const [loading, setLoading] = useState<boolean>(false);

  // Type: FormEvent<HTMLFormElement> handles the 'e' in form submission
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      console.log("Form Submitted:", formData);
    }, 1500);
  };

  // Type: ChangeEvent<HTMLInputElement> handles the 'e' in input typing
  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  return (
    <div
      className="min-h-screen bg-[#161512] text-gray-100 flex flex-col md:flex-row font-sans overflow-hidden"
      suppressHydrationWarning
    >
      {/* Left Panel: Brand & Visuals */}
      <div className="hidden md:flex md:w-1/2 bg-[#262421] relative flex-col justify-center items-center p-12 border-r border-white/5">
        <div
          className="absolute inset-0 opacity-5 pointer-events-none"
          style={{
            backgroundImage:
              "radial-gradient(circle, #fff 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        <div className="relative z-10 text-center space-y-8">
          <h1 className="text-5xl font-black tracking-tight text-white">
            Grandmaster <span className="text-emerald-500">Chess</span>
          </h1>

          <p className="text-xl text-gray-400 max-w-md mx-auto leading-relaxed">
            Join the world&apos;s most prestigious chess community. Master the
            board, climb the rankings, and challenge Grandmasters.
          </p>

          <div className="grid grid-cols-2 gap-4 mt-12">
            <div className="bg-[#312e2b] p-4 rounded-xl border border-white/5">
              <div className="text-2xl font-bold text-white">12M+</div>
              <div className="text-sm text-gray-500 uppercase tracking-widest">
                Active Players
              </div>
            </div>
            <div className="bg-[#312e2b] p-4 rounded-xl border border-white/5">
              <div className="text-2xl font-bold text-white">45k</div>
              <div className="text-sm text-gray-500 uppercase tracking-widest">
                Live Tourneys
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right Panel: Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md">
          <div className="md:hidden flex flex-col items-center mb-8 text-center">
            <h2 className="text-3xl font-bold">Grandmaster Chess</h2>
          </div>

          <div className="bg-[#262421] rounded-2xl shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/5 overflow-hidden">
            <div className="flex border-b border-white/5 bg-[#312e2b]/50">
              <button
                onClick={() => setActiveTab("login")}
                className={`flex-1 py-4 text-sm font-bold transition-all ${activeTab === "login" ? "text-white border-b-2 border-emerald-500 bg-white/5" : "text-gray-500 hover:text-gray-300"}`}
              >
                LOG IN
              </button>
              <button
                onClick={() => setActiveTab("signup")}
                className={`flex-1 py-4 text-sm font-bold transition-all ${activeTab === "signup" ? "text-white border-b-2 border-emerald-500 bg-white/5" : "text-gray-500 hover:text-gray-300"}`}
              >
                SIGN UP
              </button>
            </div>

            <div className="p-8">
              <form
                onSubmit={handleSubmit}
                className="space-y-5"
                suppressHydrationWarning
              >
                {activeTab === "signup" && (
                  <div className="space-y-2">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                      Email Address
                    </label>
                    <div className="relative">
                      <Mail
                        className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                        size={18}
                      />
                      <input
                        type="email"
                        name="email"
                        required
                        className="w-full bg-[#161512] border border-white/10 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-emerald-500/50 transition-colors"
                        placeholder="magnus@chess.com"
                        value={formData.email}
                        onChange={handleInputChange}
                      />
                    </div>
                  </div>
                )}

                <div className="space-y-2">
                  <label className="text-xs font-bold text-gray-500 uppercase tracking-wider ml-1">
                    Username
                  </label>
                  <div className="relative">
                    <User
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                      size={18}
                    />
                    <input
                      type="text"
                      name="username"
                      required
                      className="w-full bg-[#161512] border border-white/10 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-emerald-500/50 transition-colors"
                      placeholder="Enter username"
                      value={formData.username}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-end ml-1">
                    <label className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                      Password
                    </label>
                    {activeTab === "login" && (
                      <a
                        href="#"
                        className="text-xs text-emerald-500 hover:underline"
                      >
                        Forgot password?
                      </a>
                    )}
                  </div>
                  <div className="relative">
                    <Lock
                      className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                      size={18}
                    />
                    <input
                      type="password"
                      name="password"
                      required
                      className="w-full bg-[#161512] border border-white/10 rounded-lg py-3 pl-10 pr-4 focus:outline-none focus:border-emerald-500/50 transition-colors"
                      placeholder="••••••••"
                      value={formData.password}
                      onChange={handleInputChange}
                    />
                  </div>
                </div>

                {activeTab === "login" && (
                  <label className="flex items-center space-x-2 cursor-pointer group">
                    <input
                      type="checkbox"
                      name="rememberMe"
                      className="hidden"
                      checked={formData.rememberMe}
                      onChange={handleInputChange}
                    />
                    <div
                      className={`w-5 h-5 rounded border border-white/20 flex items-center justify-center transition-colors ${formData.rememberMe ? "bg-emerald-500 border-emerald-500" : "bg-transparent"}`}
                    >
                      {formData.rememberMe && (
                        <ChevronRight size={14} className="text-white" />
                      )}
                    </div>
                    <span className="text-sm text-gray-400 group-hover:text-gray-300">
                      Keep me logged in
                    </span>
                  </label>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold py-4 rounded-lg shadow-[0_4px_14px_0_rgba(16,185,129,0.39)] transition-all flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <span>
                        {activeTab === "login" ? "Log In" : "Join Now"}
                      </span>
                      <ChevronRight size={20} />
                    </>
                  )}
                </button>
              </form>

              <div className="my-8 flex items-center">
                <div className="flex-1 border-t border-white/5"></div>
                <span className="px-4 text-xs text-gray-500 font-bold uppercase tracking-widest text-center">
                  Or Continue With
                </span>
                <div className="flex-1 border-t border-white/5"></div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <button className="flex items-center justify-center py-3 px-2 rounded-lg border border-white/5 bg-[#312e2b] hover:bg-[#383531] transition-colors text-xs font-bold tracking-wide">
                  GOOGLE
                </button>
                <button className="flex items-center justify-center py-3 px-2 rounded-lg border border-white/5 bg-[#312e2b] hover:bg-[#383531] transition-colors text-xs font-bold tracking-wide">
                  PHONE NUMBER
                </button>
              </div>
            </div>
          </div>

          <p className="text-center mt-8 text-sm text-gray-500">
            By continuing, you agree to our{" "}
            <a href="#" className="text-gray-300 underline">
              Terms of Service
            </a>{" "}
            and{" "}
            <a href="#" className="text-gray-300 underline">
              Privacy Policy
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
};

export default App;
