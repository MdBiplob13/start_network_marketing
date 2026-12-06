"use client";
import Link from 'next/link'
import React from 'react'
import { FaFacebook, FaYoutube } from "react-icons/fa";
import { FaInstagramSquare } from "react-icons/fa";
import {
  Mail,
  Phone,
  MapPin,
  Sparkles,
} from "lucide-react";

const Footer = () => {
  return (
    <div>
      <footer className="bg-[#102F23] text-white">

        <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Link href="/" className="inline-flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9B65B] text-2xl font-extrabold text-[#174C36]">
                S
              </div>

              <div>
                <h3 className="text-xl font-extrabold tracking-wide">
                  START
                </h3>
                <p className="text-[9px] uppercase tracking-[2px] text-white/60">
                  Network Marketing
                </p>
              </div>
            </Link>

            <p className="mt-6 text-sm leading-8 text-white/60">
              Connecting people, products, and opportunities.
              Together, we believe in building a community where
              everyone has room to grow.
            </p>

            <div className="mt-6 flex gap-3">
              {[FaFacebook, FaInstagramSquare, FaYoutube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  aria-label="Social media"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-white transition hover:border-[#D9B65B] hover:bg-[#D9B65B] hover:text-[#174C36]"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-bold text-[#E8C66A]">
              Quick Links
            </h3>

            <div className="mt-7 space-y-4">
              {[
                ["Home", "/"],
                ["About Us", "/about-us"],
                ["Shop", "/shop"],
                ["Affiliate Program", "/affiliate-program"],
                ["How It Works", "/how-it-works"],
                ["Blog", "/blog"],
              ].map(([name, href]) => (
                <Link
                  key={name}
                  href={href}
                  className="block text-sm text-white/60 transition hover:translate-x-1 hover:text-[#E8C66A]"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          {/* Customer Support */}
          <div>
            <h3 className="text-base font-bold text-[#E8C66A]">
              Customer Support
            </h3>

            <div className="mt-7 space-y-4">
              {[
                ["Contact Us", "/contact"],
                ["My Account", "/login"],
                ["Shopping Cart", "/cart"],
                ["FAQ", "/faq"],
                ["Privacy Policy", "/privacy-policy"],
                ["Terms & Conditions", "/terms"],
              ].map(([name, href]) => (
                <Link
                  key={name}
                  href={href}
                  className="block text-sm text-white/60 transition hover:translate-x-1 hover:text-[#E8C66A]"
                >
                  {name}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-base font-bold text-[#E8C66A]">
              Get In Touch
            </h3>

            <div className="mt-7 space-y-5">

              <div className="flex items-start gap-3">
                <MapPin size={19} className="shrink-0 text-[#D9B65B]" />
                <p className="text-sm leading-7 text-white/60">
                  Your Business Address
                  <br />
                  Your City, Bangladesh
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Phone size={18} className="text-[#D9B65B]" />
                <p className="text-sm text-white/60">
                  +880 1XXXXXXXXX
                </p>
              </div>

              <div className="flex items-center gap-3">
                <Mail size={18} className="text-[#D9B65B]" />
                <p className="text-sm text-white/60">
                  info@example.com
                </p>
              </div>

            </div>
          </div>

        </div>

        <div className="border-t border-white/10">
          <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-5 py-6 text-xs text-white/50 sm:px-8 md:flex-row">
            <p>
              © 2026 Start Network Marketing. All rights reserved.
            </p>

            <p>
              Built on Trust. Growing Together.
            </p>
          </div>
        </div>
        

      </footer>
    </div>
  )
}

export default Footer