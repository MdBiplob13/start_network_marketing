
"use client";

import React, { useState } from "react";
import Link from "next/link";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

export default function SignupPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [accountType, setAccountType] = useState("affiliate");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
    confirmPassword: "",
    agree: false,
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      alert("Passwords do not match.");
      return;
    }

    console.log("Signup Data:", {
      ...formData,
      accountType,
    });
  };

  const updateField = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <>
      <Navbar />

      <main className="bg-[#FAF9F2] py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid lg:grid-cols-[0.9fr_1.1fr] bg-white rounded-3xl overflow-hidden shadow-xl shadow-[#173B2B]/10 border border-[#e9eee8]">

          {/* Left Brand Panel */}
          <div className="relative bg-[#14583C] text-white p-8 sm:p-12 lg:p-14 flex flex-col justify-between overflow-hidden min-h-[550px]">

            <div className="absolute -top-24 -right-24 w-80 h-80 rounded-full border-[45px] border-white/5" />
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-[#278453]/40 to-transparent" />

            <div className="relative z-10">
              <span className="text-[#F5C542] text-sm font-bold tracking-widest">
                BE PART OF SOMETHING BIGGER
              </span>

              <h1 className="text-4xl sm:text-5xl font-bold leading-tight mt-7">
                Start Your
                <br />
                <span className="text-[#F5C542]">Journey Today.</span>
              </h1>

              <p className="text-white/75 leading-7 mt-6 max-w-md">
                Discover products you love, connect with a growing
                community, and explore opportunities to grow together.
                Your next chapter starts with one simple step.
              </p>

              <div className="mt-12 space-y-5">
                {[
                  ["01", "Join a growing community"],
                  ["02", "Discover quality products"],
                  ["03", "Build your own journey"],
                ].map(([number, text]) => (
                  <div key={number} className="flex items-center gap-4">
                    <span className="w-10 h-10 rounded-full bg-white/10 border border-white/15 flex items-center justify-center text-[#F5C542] text-sm font-bold">
                      {number}
                    </span>
                    <p className="text-sm font-medium text-white/90">
                      {text}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <p className="relative z-10 text-white/50 text-xs mt-12">
              One community. Endless possibilities.
            </p>
          </div>

          {/* Signup Form */}
          <div className="p-7 sm:p-10 lg:p-12">
            <div className="max-w-lg mx-auto">

              <div className="mb-7">
                <p className="text-[#278453] text-sm font-bold tracking-widest uppercase">
                  Create Your Account
                </p>
                <h2 className="text-3xl font-bold text-[#173B2B] mt-2">
                  Join Our Community
                </h2>
                <p className="text-gray-500 text-sm mt-2">
                  Fill in your information to get started.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">

                {/* Account Type */}
                <div>
                  <label className="block text-sm font-semibold text-[#173B2B] mb-3">
                    I want to join as
                  </label>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      {
                        value: "customer",
                        title: "Customer",
                        description: "Explore and shop products",
                      },
                      {
                        value: "affiliate",
                        title: "Affiliate",
                        description: "Shop and grow your network",
                      },
                    ].map((type) => (
                      <button
                        key={type.value}
                        type="button"
                        onClick={() => setAccountType(type.value)}
                        className={`text-left p-4 rounded-xl border-2 transition ${
                          accountType === type.value
                            ? "border-[#278453] bg-[#278453]/5"
                            : "border-gray-200 hover:border-[#278453]/40"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-bold text-[#173B2B] text-sm">
                            {type.title}
                          </span>
                          <span
                            className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                              accountType === type.value
                                ? "border-[#278453]"
                                : "border-gray-300"
                            }`}
                          >
                            {accountType === type.value && (
                              <span className="w-2 h-2 rounded-full bg-[#278453]" />
                            )}
                          </span>
                        </div>
                        <p className="text-xs text-gray-500 mt-2 leading-5">
                          {type.description}
                        </p>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Full Name */}
                <div>
                  <label className="block text-sm font-semibold text-[#173B2B] mb-2">
                    Full Name
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F2]/50 outline-none focus:border-[#278453] focus:ring-2 focus:ring-[#278453]/10 transition"
                  />
                </div>

                {/* Email and Phone */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-[#173B2B] mb-2">
                      Email Address
                    </label>
                    <input
                      type="email"
                      required
                      placeholder="you@example.com"
                      value={formData.email}
                      onChange={(e) => updateField("email", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F2]/50 outline-none focus:border-[#278453] focus:ring-2 focus:ring-[#278453]/10 transition"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-[#173B2B] mb-2">
                      Phone Number
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="+880 1XXXXXXXXX"
                      value={formData.phone}
                      onChange={(e) => updateField("phone", e.target.value)}
                      className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F2]/50 outline-none focus:border-[#278453] focus:ring-2 focus:ring-[#278453]/10 transition"
                    />
                  </div>
                </div>

                {/* Password */}
                <div>
                  <label className="block text-sm font-semibold text-[#173B2B] mb-2">
                    Password
                  </label>
                  <div className="relative">
                    <input
                      type={showPassword ? "text" : "password"}
                      required
                      minLength={8}
                      placeholder="Create a password (8+ characters)"
                      value={formData.password}
                      onChange={(e) => updateField("password", e.target.value)}
                      className="w-full px-4 py-3 pr-16 rounded-xl border border-gray-200 bg-[#FAF9F2]/50 outline-none focus:border-[#278453] focus:ring-2 focus:ring-[#278453]/10 transition"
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

                {/* Confirm Password */}
                <div>
                  <label className="block text-sm font-semibold text-[#173B2B] mb-2">
                    Confirm Password
                  </label>
                  <input
                    type="password"
                    required
                    minLength={8}
                    placeholder="Enter your password again"
                    value={formData.confirmPassword}
                    onChange={(e) =>
                      updateField("confirmPassword", e.target.value)
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-[#FAF9F2]/50 outline-none focus:border-[#278453] focus:ring-2 focus:ring-[#278453]/10 transition"
                  />
                </div>

                {/* Terms */}
                <label className="flex items-start gap-3 text-xs text-gray-500 leading-5 cursor-pointer pt-1">
                  <input
                    type="checkbox"
                    required
                    checked={formData.agree}
                    onChange={(e) => updateField("agree", e.target.checked)}
                    className="accent-[#14583C] w-4 h-4 mt-0.5 shrink-0"
                  />
                  <span>
                    I agree to the{" "}
                    <Link href="/pages/terms" className="text-[#278453] font-semibold underline">
                      Terms & Conditions
                    </Link>{" "}
                    and{" "}
                    <Link href="/pages/privacy" className="text-[#278453] font-semibold underline">
                      Privacy Policy
                    </Link>.
                  </span>
                </label>

                <button
                  type="submit"
                  className="w-full bg-[#14583C] hover:bg-[#278453] text-white font-bold py-4 rounded-xl transition duration-300 shadow-lg shadow-[#14583C]/15"
                >
                  Create My Account <span className="ml-2">→</span>
                </button>
              </form>

              <p className="text-center text-sm text-gray-600 mt-7">
                Already have an account?{" "}
                <Link
                  href="/pages/auth/login"
                  className="font-bold text-[#278453] hover:underline"
                >
                  Sign In
                </Link>
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
