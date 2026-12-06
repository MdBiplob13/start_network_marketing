
"use client";
import React from "react";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ShoppingBag,
  Search,
  ShoppingCart,
  PackageCheck,
  Users,
  UserPlus,
  Share2,
  Link2,
  TrendingUp,
  Wallet,
  GraduationCap,
  CheckCircle2,
  Sparkles,
  HeartHandshake,
  ShieldCheck,
  ChevronDown,
  MessageCircle,
  Gift,
} from "lucide-react";

import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

// ------------------------------------------------------
// SHOPPING PROCESS
// ------------------------------------------------------

const shoppingSteps = [
  {
    number: "01",
    icon: Search,
    title: "Explore Products",
    description:
      "Browse our collection and discover products that match your needs. Explore different categories and find something you love.",
  },
  {
    number: "02",
    icon: ShoppingBag,
    title: "Choose Your Products",
    description:
      "Check product details, compare available options, and select the items you want to purchase.",
  },
  {
    number: "03",
    icon: ShoppingCart,
    title: "Place Your Order",
    description:
      "Add your favorite products to your cart and follow the checkout process to complete your order.",
  },
  {
    number: "04",
    icon: PackageCheck,
    title: "Receive Your Order",
    description:
      "Once your order is processed, you can look forward to receiving your selected products.",
  },
];

// ------------------------------------------------------
// AFFILIATE PROCESS
// ------------------------------------------------------

const affiliateSteps = [
  {
    number: "01",
    icon: UserPlus,
    title: "Create Your Account",
    description:
      "Join the platform by creating your affiliate account and completing the required registration details.",
  },
  {
    number: "02",
    icon: Link2,
    title: "Get Your Referral Link",
    description:
      "Access your personal referral link and use it to introduce products and the platform to others.",
  },
  {
    number: "03",
    icon: Share2,
    title: "Share & Recommend",
    description:
      "Share products with your friends, family, and audience through your preferred communication channels.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Grow Your Network",
    description:
      "Build relationships, connect with new customers, and develop your affiliate marketing skills over time.",
  },
  {
    number: "05",
    icon: Wallet,
    title: "Track Your Progress",
    description:
      "Use your affiliate dashboard to review available performance information and eligible commissions.",
  },
];

// ------------------------------------------------------
// PLATFORM BENEFITS
// ------------------------------------------------------

const benefits = [
  {
    icon: ShoppingBag,
    title: "Products in One Place",
    description:
      "Explore a variety of products through one convenient shopping platform.",
  },
  {
    icon: Users,
    title: "Community Support",
    description:
      "Connect with people who share knowledge, experiences, and ideas.",
  },
  {
    icon: GraduationCap,
    title: "Learn as You Grow",
    description:
      "Develop communication, product promotion, and digital marketing skills.",
  },
  {
    icon: ShieldCheck,
    title: "A Clear Experience",
    description:
      "Find the information you need and understand the steps involved in using the platform.",
  },
];

const faqs = [
  {
    question: "Do I need an account to browse products?",
    answer:
      "You can explore the available products without an affiliate account. An account may be required when placing an order or using certain platform features.",
  },
  {
    question: "How do I become an affiliate?",
    answer:
      "Visit the Affiliate Program page, review the available information, and follow the registration process to get started.",
  },
  {
    question: "How does the referral link work?",
    answer:
      "Your referral link is designed to identify visitors who come through your recommendation. Eligible activity can then be associated with your affiliate account according to the platform's commission rules.",
  },
  {
    question: "Can I earn money immediately after joining?",
    answer:
      "Affiliate earnings are not guaranteed. Results depend on eligible referrals, actual purchases, the commission structure, and the platform's applicable terms.",
  },
  {
    question: "Where can I check my affiliate progress?",
    answer:
      "Once the affiliate dashboard is available to your account, you can use it to review referral activity and eligible commission information.",
  },
  {
    question: "Who can I contact if I need help?",
    answer:
      "You can visit the Contact page to find the available support channels and get assistance with your questions.",
  },
];

// ------------------------------------------------------
// REUSABLE SECTION HEADING
// ------------------------------------------------------

function SectionHeading({ eyebrow, title, description, light = false }) {
  return (
    <div className="mx-auto mb-14 max-w-2xl text-center">
      <p
        className={`mb-3 text-xs font-bold uppercase tracking-[0.22em] ${
          light ? "text-[#e4c477]" : "text-[#b28a3d]"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl ${
          light ? "text-white" : "text-[#244b32]"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mt-4 text-sm leading-7 sm:text-base ${
          light ? "text-white/65" : "text-gray-500"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

// ------------------------------------------------------
// HOW IT WORKS PAGE
// ------------------------------------------------------

export default function HowItWorksPage() {
  const [activeTab, setActiveTab] = React.useState("shopping");
  const [openFaq, setOpenFaq] = React.useState(0);

  const activeSteps =
    activeTab === "shopping" ? shoppingSteps : affiliateSteps;

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#faf9f5] text-[#263c2d]">

        {/* ================================================
            HERO SECTION
        ================================================= */}

        <section className="relative overflow-hidden bg-[#173e2a]">
          <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#d4b15e]/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#b6d0ad]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-[1800px] items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-14 lg:py-28 2xl:px-20 2xl:py-36">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d5b56a]/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5c77f]">
                <Sparkles size={14} />
                Simple Steps. New Possibilities.
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl 2xl:text-7xl">
                Getting Started Is
                <span className="mt-2 block text-[#e4c477]">
                  Easier Than You Think.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
                Whether you are here to discover great products or
                explore affiliate marketing, we make it easier to
                understand how everything works. Follow a few simple
                steps and start your journey with us.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/pages/shop"
                  className="inline-flex items-center gap-3 rounded-full bg-[#d7b45f] px-7 py-4 text-sm font-bold text-[#173e2a] transition hover:bg-[#edce82]"
                >
                  Start Shopping
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/pages/affiliate-program"
                  className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Become an Affiliate
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-white/10" />

              <div className="relative overflow-hidden rounded-[1.8rem]">
                <Image
                  src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=1200&q=90"
                  alt="Customer enjoying an online shopping experience"
                  width={1200}
                  height={900}
                  priority
                  unoptimized
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#173e2a]/70 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/90 p-5 backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                  <p className="text-sm font-bold text-[#244b32]">
                    Your Journey Starts Here
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Discover products, build connections, and
                    explore new possibilities.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ================================================
            TWO WAYS TO GET STARTED
        ================================================= */}

        <section className="mx-auto max-w-[1800px] px-5 py-16 sm:px-8 md:py-24 lg:px-14 2xl:px-20">

          <SectionHeading
            eyebrow="Choose Your Journey"
            title="Two Ways to Be Part of Our Community"
            description="Start with the experience that matches your goals. You can explore our products as a customer or discover the affiliate opportunity."
          />

          <div className="grid gap-7 md:grid-cols-2 lg:gap-10">

            {/* Shopping card */}
            <div className="group overflow-hidden rounded-[2rem] border border-[#e7e3d8] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#244b32]/10">
              <div className="relative h-64 overflow-hidden sm:h-80">
                <Image
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1000&q=85"
                  alt="A collection of fresh shopping products"
                  width={1000}
                  height={700}
                  unoptimized
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#173e2a]/80 to-transparent" />

                <div className="absolute bottom-6 left-6">
                  <span className="rounded-full bg-[#d7b45f] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#173e2a]">
                    For Customers
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                    Shop & Discover
                  </h3>
                </div>
              </div>

              <div className="p-7 sm:p-9">
                <p className="text-sm leading-7 text-gray-500">
                  Looking for quality products? Browse our collection,
                  find what you need, and enjoy a convenient shopping
                  experience.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "Browse different product categories",
                    "Discover product details and prices",
                    "Add products to your cart",
                    "Place your order",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-[#4e6253]"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-[#b28a3d]"
                      />
                      {item}
                    </div>
                  ))}
                </div>

                <Link
                  href="/pages/shop"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#244b32] transition hover:text-[#a17b37]"
                >
                  Explore the Shop
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

            {/* Affiliate card */}
            <div className="group overflow-hidden rounded-[2rem] border border-[#e7e3d8] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#244b32]/10">
              <div className="relative h-64 overflow-hidden sm:h-80">
                <Image
                  src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1000&q=85"
                  alt="People collaborating and working together"
                  width={1000}
                  height={700}
                  unoptimized
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#173e2a]/80 to-transparent" />

                <div className="absolute bottom-6 left-6">
                  <span className="rounded-full bg-[#d7b45f] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#173e2a]">
                    For Affiliates
                  </span>
                  <h3 className="mt-3 text-2xl font-bold text-white sm:text-3xl">
                    Share & Grow
                  </h3>
                </div>
              </div>

              <div className="p-7 sm:p-9">
                <p className="text-sm leading-7 text-gray-500">
                  Interested in affiliate marketing? Learn about the
                  program, share products with others, and explore
                  opportunities to grow your network.
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "Register for the affiliate program",
                    "Get your personal referral link",
                    "Recommend products to others",
                    "Track eligible referrals and commissions",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-3 text-sm text-[#4e6253]"
                    >
                      <CheckCircle2
                        size={17}
                        className="shrink-0 text-[#b28a3d]"
                      />
                      {item}
                    </div>
                  ))}
                </div>

                <Link
                  href="/pages/affiliate-program"
                  className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#244b32] transition hover:text-[#a17b37]"
                >
                  Explore Affiliate Program
                  <ArrowRight size={18} />
                </Link>
              </div>
            </div>

          </div>
        </section>

        {/* ================================================
            INTERACTIVE STEP-BY-STEP GUIDE
        ================================================= */}

        <section className="bg-[#f0f0e8]">
          <div className="mx-auto max-w-[1800px] px-5 py-16 sm:px-8 md:py-24 lg:px-14 2xl:px-20">

            <SectionHeading
              eyebrow="Step by Step"
              title="How Does It Work?"
              description="Choose a process below to see how you can get started with our platform."
            />

            {/* Tabs */}
            <div className="mx-auto mb-12 flex max-w-md rounded-full border border-[#e2dfd4] bg-white p-1.5">
              <button
                onClick={() => setActiveTab("shopping")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold transition ${
                  activeTab === "shopping"
                    ? "bg-[#244b32] text-white shadow-md"
                    : "text-gray-500 hover:text-[#244b32]"
                }`}
              >
                <ShoppingBag size={17} />
                Shopping
              </button>

              <button
                onClick={() => setActiveTab("affiliate")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-full px-4 py-3 text-sm font-bold transition ${
                  activeTab === "affiliate"
                    ? "bg-[#244b32] text-white shadow-md"
                    : "text-gray-500 hover:text-[#244b32]"
                }`}
              >
                <Users size={17} />
                Affiliate
              </button>
            </div>

            {/* Steps */}
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
              {activeSteps.map((step, index) => {
                const Icon = step.icon;

                return (
                  <div
                    key={`${activeTab}-${step.number}`}
                    className="relative rounded-2xl border border-[#e4e1d6] bg-white p-6 transition duration-300 hover:-translate-y-1 hover:shadow-lg sm:p-7"
                  >
                    <div className="mb-6 flex items-center justify-between">
                      <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#315b3b]">
                        <Icon size={25} />
                      </div>

                      <span className="text-3xl font-bold text-[#e6e3d8]">
                        {step.number}
                      </span>
                    </div>

                    <h3 className="text-lg font-bold text-[#244b32]">
                      {step.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {step.description}
                    </p>

                    {index !== activeSteps.length - 1 && (
                      <div className="absolute -right-3 top-10 z-10 hidden h-6 w-6 items-center justify-center rounded-full border border-[#e4e1d6] bg-white text-[#b28a3d] xl:flex">
                        <ArrowRight size={13} />
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            <p className="mt-8 text-center text-xs text-gray-500">
              Select the tabs above to switch between shopping and
              affiliate steps.
            </p>

          </div>
        </section>

        {/* ================================================
            AFFILIATE MARKETING EXPLAINER
        ================================================= */}

        <section className="mx-auto grid max-w-[1800px] items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:gap-20 lg:px-14 2xl:px-20 2xl:py-32">

          <div className="relative">
            <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-3xl bg-[#e8dfc6]" />

            <div className="relative overflow-hidden rounded-[2rem]">
              <Image
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=1200&q=90"
                alt="Team members discussing ideas and business opportunities"
                width={1200}
                height={1000}
                unoptimized
                className="h-[320px] w-full object-cover sm:h-[430px] lg:h-[540px]"
              />
            </div>

            <div className="absolute -bottom-7 right-5 rounded-2xl border border-[#e9e5d9] bg-white p-5 shadow-xl sm:right-8">
              <div className="flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#edf1e8] text-[#315b3b]">
                  <HeartHandshake size={22} />
                </div>
                <div>
                  <p className="text-sm font-bold text-[#244b32]">
                    Grow Together
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Learn. Share. Connect.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="pt-5 md:pt-0">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b28a3d]">
              Understanding Affiliate Marketing
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#244b32] sm:text-4xl lg:text-5xl">
              Share What You Love. Build Meaningful Connections.
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-600 sm:text-base">
              Affiliate marketing is a way to recommend products
              through a personal referral link. When someone discovers
              a product through your link and completes an eligible
              purchase, the referral may qualify for a commission
              under the program's rules.
            </p>

            <div className="mt-8 space-y-5">
              {[
                {
                  title: "Your Personal Referral Link",
                  description:
                    "Share a link that helps identify customers who visit through your recommendation.",
                  icon: Link2,
                },
                {
                  title: "Product Recommendations",
                  description:
                    "Introduce products you believe may be useful to your audience.",
                  icon: Gift,
                },
                {
                  title: "Performance Tracking",
                  description:
                    "Review eligible referral activity and commission information through your dashboard.",
                  icon: TrendingUp,
                },
              ].map((item) => {
                const Icon = item.icon;

                return (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf1e8] text-[#315b3b]">
                      <Icon size={22} />
                    </div>

                    <div>
                      <h3 className="text-base font-bold text-[#244b32]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-6 text-gray-500">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

            <p className="mt-7 rounded-xl border border-[#e7e2d4] bg-[#f4f0e5] p-4 text-xs leading-6 text-[#687365]">
              Affiliate commissions are subject to program rules,
              eligible purchases, and applicable terms. Earnings are
              not guaranteed.
            </p>

            <Link
              href="/pages/affiliate-program"
              className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#244b32] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#356143]"
            >
              Learn About the Program
              <ArrowRight size={18} />
            </Link>
          </div>

        </section>

        {/* ================================================
            PLATFORM BENEFITS
        ================================================= */}

        <section className="bg-white">
          <div className="mx-auto max-w-[1800px] px-5 py-16 sm:px-8 md:py-24 lg:px-14 2xl:px-20">

            <SectionHeading
              eyebrow="The Experience"
              title="Designed Around People"
              description="We want every part of the experience to feel useful, welcoming, and easy to understand."
            />

            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
              {benefits.map((benefit) => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="rounded-2xl border border-[#e9e6dc] bg-[#faf9f5] p-7 transition hover:-translate-y-1 hover:shadow-lg"
                  >
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e9e2cf] text-[#9c7937]">
                      <Icon size={25} />
                    </div>

                    <h3 className="mt-6 text-lg font-bold text-[#244b32]">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-gray-500">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* ================================================
            FAQ
        ================================================= */}

        <section className="mx-auto grid max-w-[1800px] gap-12 px-5 py-16 sm:px-8 md:py-24 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:px-14 2xl:px-20 2xl:py-28">

          <div>
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b28a3d]">
              Need More Information?
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#244b32] sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-5 text-sm leading-7 text-gray-500 sm:text-base">
              Have questions about shopping or affiliate marketing?
              Here are some answers to help you understand how the
              platform works.
            </p>

            <div className="mt-8 rounded-2xl bg-[#edf1e8] p-6">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#244b32] text-white">
                <MessageCircle size={22} />
              </div>

              <h3 className="mt-5 text-lg font-bold text-[#244b32]">
                Still Have Questions?
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Our team is here to help you understand the platform.
              </p>

              <Link
                href="/pages/contact"
                className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#244b32]"
              >
                Contact Us
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>

          <div className="space-y-3">
            {faqs.map((faq, index) => {
              const isOpen = openFaq === index;

              return (
                <div
                  key={faq.question}
                  className="overflow-hidden rounded-2xl border border-[#e9e6dc] bg-white"
                >
                  <button
                    onClick={() =>
                      setOpenFaq(isOpen ? -1 : index)
                    }
                    className="flex w-full items-center justify-between gap-5 p-5 text-left sm:p-6"
                  >
                    <span className="text-sm font-bold text-[#244b32] sm:text-base">
                      {faq.question}
                    </span>

                    <ChevronDown
                      size={19}
                      className={`shrink-0 text-[#a17b37] transition-transform ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#eeeae0] px-5 pb-6 pt-4 sm:px-6">
                      <p className="text-sm leading-7 text-gray-500">
                        {faq.answer}
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>

        </section>

        {/* ================================================
            FINAL CTA
        ================================================= */}

        <section className="px-5 pb-16 sm:px-8 md:pb-24 lg:px-14 2xl:px-20">
          <div className="relative mx-auto max-w-[1800px] overflow-hidden rounded-[2rem] bg-[#173e2a] px-7 py-14 text-center sm:px-12 lg:py-20">

            <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#d5b56a]/10 blur-2xl" />
            <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#b6d0ad]/10 blur-2xl" />

            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d7b45f] text-[#173e2a]">
                <Sparkles size={25} />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e4c477]">
                Take Your Next Step
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                Ready to Begin Your Journey?
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/65 sm:text-base">
                Explore our products, connect with our community,
                and discover what is possible when you take the
                first step.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  href="/pages/shop"
                  className="inline-flex items-center gap-3 rounded-full bg-[#d7b45f] px-7 py-4 text-sm font-bold text-[#173e2a] transition hover:bg-[#edce82]"
                >
                  Explore Products
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/pages/affiliate-program"
                  className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Join as an Affiliate
                </Link>
              </div>
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
