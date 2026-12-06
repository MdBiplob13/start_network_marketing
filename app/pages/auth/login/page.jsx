
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    remember: true,
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login Data:", formData);
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#FAF9F2] min-h-screen py-14 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-2 bg-white rounded-3xl overflow-hidden shadow-xl shadow-[#173B2B]/10 border border-[#e9eee8]">

          {/* Left Brand Panel */}
          <div className="relative bg-[#14583C] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between min-h-[530px] overflow-hidden">

            <div className="absolute -top-28 -right-28 w-80 h-80 rounded-full border-[45px] border-white/5" />
            <div className="absolute -bottom-32 -left-24 w-80 h-80 rounded-full bg-[#278453]/30 blur-2xl" />

            <div className="relative z-10">
              <span className="inline-flex items-center gap-2 text-sm text-[#F5C542] font-semibold tracking-wide">
                <span className="w-8 h-[2px] bg-[#F5C542]" />
                WELCOME BACK
              </span>

              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mt-7">
                Your Journey
                <br />
                <span className="text-[#F5C542]">Continues Here.</span>
              </h1>

              <p className="text-white/75 mt-6 leading-7 max-w-md">
                Great to see you again! Sign in to explore your account,
                manage your activities, and continue building your journey
                with our growing community.
              </p>
            </div>

            <div className="relative z-10 mt-16">
              <div className="grid grid-cols-3 gap-3">
                {[
                  ["01", "Connect"],
                  ["02", "Grow"],
                  ["03", "Succeed"],
                ].map(([number, label]) => (
                  <div key={number} className="border-t border-white/25 pt-4">
                    <p className="text-[#F5C542] text-sm font-bold">{number}</p>
                    <p className="font-semibold mt-1">{label}</p>
                  </div>
                ))}
              </div>
              <p className="text-white/50 text-xs mt-8">
                Together, we grow stronger.
              </p>
            </div>
          </div>

          {/* Right Login Form */}
          <div className="p-7 sm:p-12 lg:p-14 flex flex-col justify-center">
            <div className="max-w-md mx-auto w-full">

              <div className="mb-9">
                <p className="text-[#278453] text-sm font-bold tracking-widest uppercase">
                  Member Access
                </p>
                <h2 className="text-3xl font-bold text-[#173B2B] mt-3">
                  Welcome Back!
                </h2>
                <p className="text-gray-500 mt-2 text-sm">
                  Enter your details to access your account.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-5">

                <div>
                  <label className="block text-sm font-semibold text-[#173B2B] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full h-13 px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F2]/50 outline-none focus:border-[#278453] focus:ring-2 focus:ring-[#278453]/10 transition"
                  />
                </div>

                <div>
                  <div className="flex justify-between items-center mb-2">
                    <label className="text-sm font-semibold text-[#173B2B]">
                      Password
                    </label>
                    <Link
                      href="/pages/forgot-password"
                      className="text-xs font-semibold text-[#278453] hover:text-[#14583C]"
                    >
                      Forgot Password?
                    </Link>
                  </div>

                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      placeholder="Enter your password"
                      value={formData.password}
                      onChange={(e) =>
                        setFormData({ ...formData, password: e.target.value })
                      }
                      className="w-full h-13 px-4 py-3 pr-16 rounded-xl border border-gray-200 bg-[#FAF9F2]/50 outline-none focus:border-[#278453] focus:ring-2 focus:ring-[#278453]/10 transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-[#278453]"
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                </div>

                <label className="flex items-center gap-2 text-sm text-gray-600 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formData.remember}
                    onChange={(e) =>
                      setFormData({ ...formData, remember: e.target.checked })
                    }
                    className="accent-[#14583C] w-4 h-4"
                  />
                  Remember me
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#14583C] hover:bg-[#278453] text-white font-bold py-4 rounded-xl transition duration-300 shadow-lg shadow-[#14583C]/15"
                >
                  Sign In <span className="ml-2">→</span>
                </button>
              </form>

              <div className="relative my-8">
                <div className="border-t border-gray-200" />
                <span className="absolute left-1/2 -translate-x-1/2 -top-2.5 bg-white px-4 text-xs text-gray-400">
                  NEW TO OUR COMMUNITY?
                </span>
              </div>

              <p className="text-center text-sm text-gray-600">
                Don't have an account?{" "}
                <Link
                  href="/pages/signup"
                  className="font-bold text-[#278453] hover:underline"
                >
                  Create Account
                </Link>
              </p>

              <p className="text-center text-xs text-gray-400 mt-10">
                By continuing, you agree to our{" "}
                <Link href="/pages/terms" className="underline">
                  Terms
                </Link>{" "}
                and{" "}
                <Link href="/pages/privacy" className="underline">
                  Privacy Policy
                </Link>.
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
