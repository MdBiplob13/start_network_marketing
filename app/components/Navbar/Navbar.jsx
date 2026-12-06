
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  Menu,
  X,
  Search,
  ShoppingCart,
  UserRound,
  ChevronDown,
  Headphones,
  Gift,
} from "lucide-react";



const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/pages/shop"},
  { name: "About Us", href: "/pages/about" },
  { name: "How It Works", href: "/pages/how-it-works" },
  { name: "Affiliate Program", href: "/pages/affiliate-program" },
  { name: "Contact", href: "/pages/contact" },
];

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");

  // Frontend demo cart count
  const cartCount = 2;

  return (
    <header className="sticky top-0 z-50 w-full bg-white shadow-sm">
      

      {/* Announcement Bar */}
      <div className="bg-[#174C36] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 text-xs sm:text-sm">

          <p className="flex items-center gap-2">
            <Gift size={15} className="text-[#E8C66A]" />
            <span>
              Welcome to Start Network Marketing —
              <span className="ml-1 font-semibold text-[#E8C66A]">
                Grow Together, Earn Together!
              </span>
            </span>
          </p>

          <Link
            href="/contact"
            className="hidden items-center gap-2 transition hover:text-[#E8C66A] sm:flex"
          >
            <Headphones size={15} />
            Need Help?
          </Link>

        </div>
      </div>

      {/* Main Navbar */}
      <div className="border-b border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-5 px-4 py-4">

          {/* Logo */}
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#174C36] text-xl font-bold text-[#E8C66A]">
              S
            </div>

            <div className="leading-tight">
              <h1 className="text-lg font-extrabold tracking-tight text-[#174C36] sm:text-xl">
                START
              </h1>
              <p className="text-[9px] font-semibold uppercase tracking-[2px] text-gray-500">
                Network Marketing
              </p>
            </div>
          </Link>

          {/* Desktop Search */}
          <div className="hidden max-w-md flex-1 lg:block">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                window.location.href =
                  `/shop?search=${encodeURIComponent(searchQuery)}`;
              }}
              className="flex items-center rounded-full border border-gray-200 bg-gray-50 px-4 py-2.5 transition focus-within:border-[#174C36]"
            >
              <Search size={19} className="text-gray-400" />

              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="ml-3 w-full bg-transparent text-sm outline-none placeholder:text-gray-400"
              />

              <button
                type="submit"
                className="rounded-full bg-[#174C36] px-5 py-2 text-xs font-semibold text-white transition hover:bg-[#236448]"
              >
                Search
              </button>
            </form>
          </div>

          {/* Right Actions */}
          <div className="flex shrink-0 items-center gap-3">

            {/* Account */}
            <Link
              href="/pages/auth/login"
              className="hidden items-center gap-2 rounded-full border border-gray-200 px-4 py-2.5 text-sm font-semibold text-gray-700 transition hover:border-[#174C36] hover:text-[#174C36] sm:flex"
            >
              <UserRound size={18} />
              <span>Login</span>
            </Link>

            {/* Register */}
            <Link
              href="/pages/auth/signup"
              className="hidden rounded-full bg-[#174C36] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#236448] md:block"
            >
              Join Now
            </Link>

            {/* Cart */}
            <Link
              href="/pages/cart"
              className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#F5F7F3] text-[#174C36] transition hover:bg-[#E8EFE9]"
            >
              <ShoppingCart size={20} />

              <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#D9AE48] text-[10px] font-bold text-white">
                {cartCount}
              </span>
            </Link>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="flex h-10 w-10 items-center justify-center rounded-full bg-[#174C36] text-white lg:hidden"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>

          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden border-b border-gray-100 lg:block">
        <div className="mx-auto flex max-w-7xl items-center justify-center gap-9 px-4">

          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="group flex items-center gap-1 py-4 text-sm font-semibold text-gray-600 transition hover:text-[#174C36]"
            >
              {link.name}

              {link.dropdown && (
                <ChevronDown
                  size={15}
                  className="transition group-hover:rotate-180"
                />
              )}
            </Link>
          ))}

        </div>
      </nav>

      {/* Mobile Navigation */}
      <div
        className={`overflow-hidden border-b border-gray-100 bg-white transition-all duration-300 lg:hidden ${
          mobileMenuOpen
            ? "max-h-[600px] opacity-100"
            : "max-h-0 border-transparent opacity-0"
        }`}
      >
        <div className="space-y-4 px-5 py-5">

          {/* Mobile Search */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              window.location.href =
                `/shop?search=${encodeURIComponent(searchQuery)}`;
              setMobileMenuOpen(false);
            }}
            className="flex items-center rounded-xl border border-gray-200 bg-gray-50 px-3 py-3"
          >
            <Search size={18} className="text-gray-400" />

            <input
              type="text"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="ml-3 w-full bg-transparent text-sm outline-none"
            />
          </form>

          {/* Mobile Links */}
          <div className="flex flex-col">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="flex items-center justify-between border-b border-gray-100 py-3.5 text-sm font-semibold text-gray-700 transition hover:text-[#174C36]"
              >
                {link.name}

                {link.dropdown && (
                  <ChevronDown size={16} />
                )}
              </Link>
            ))}
          </div>

          {/* Mobile Account Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <Link
              href="/pages/auth/login"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl border border-[#174C36] py-3 text-center text-sm font-semibold text-[#174C36]"
            >
              Login
            </Link>

            <Link
              href="/pages/auth/signup"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-xl bg-[#174C36] py-3 text-center text-sm font-semibold text-white"
            >
              Join Now
            </Link>
          </div>

        </div>
      </div>

    </header>
  );
}
