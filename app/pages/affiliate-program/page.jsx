
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  CircleDollarSign,
  ClipboardList,
  Gift,
  Handshake,
  Headphones,
  Link2,
  Megaphone,
  Network,
  Share2,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Target,
  TrendingUp,
  Users,
  Wallet,
  Zap,
} from "lucide-react";

const benefits = [
  {
    icon: CircleDollarSign,
    title: "Earn Through Referrals",
    description:
      "Recommend products you believe in and create earning opportunities through successful referrals.",
  },
  {
    icon: Link2,
    title: "Your Own Referral Link",
    description:
      "Get a unique referral link that makes it easier to share products and introduce new customers.",
  },
  {
    icon: Network,
    title: "Grow Your Network",
    description:
      "Build meaningful connections, introduce others to the platform, and grow your community.",
  },
  {
    icon: Wallet,
    title: "Track Your Earnings",
    description:
      "Keep an eye on your referral activity and earnings through your affiliate dashboard.",
  },
  {
    icon: Headphones,
    title: "Support When You Need It",
    description:
      "Get guidance and assistance as you learn about the platform and develop your affiliate journey.",
  },
  {
    icon: TrendingUp,
    title: "Room to Grow",
    description:
      "Develop your marketing skills, build relationships, and work toward your personal goals.",
  },
];

const steps = [
  {
    number: "01",
    icon: Users,
    title: "Create Your Account",
    description:
      "Sign up and become part of the Start Network Marketing community.",
  },
  {
    number: "02",
    icon: Link2,
    title: "Get Your Referral Link",
    description:
      "Access your unique referral link and learn how to share it with others.",
  },
  {
    number: "03",
    icon: Share2,
    title: "Share & Recommend",
    description:
      "Introduce people to products and opportunities that may be valuable to them.",
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Grow Your Network",
    description:
      "Build relationships, connect with new people, and develop your affiliate community.",
  },
];

const faqs = [
  {
    question: "What is the Start Network Marketing Affiliate Program?",
    answer:
      "It is an opportunity to introduce people to our products and platform through your personal referral link. You can build a network, recommend products, and participate in the affiliate program according to its terms.",
  },
  {
    question: "How do I become an affiliate?",
    answer:
      "You can get started by creating an account through the Join Now option. Once the affiliate registration process is available, you can access your affiliate tools and referral information.",
  },
  {
    question: "Do I need marketing experience?",
    answer:
      "No previous marketing experience is required to get started. A willingness to learn, communicate honestly, and build relationships can help you develop your skills over time.",
  },
  {
    question: "How do referral links work?",
    answer:
      "Your referral link is a unique link associated with your affiliate account. You can share it with people who may be interested in exploring our products or platform.",
  },
  {
    question: "Where can I see my referral activity?",
    answer:
      "The planned affiliate dashboard will help affiliates review their referral activity and related account information. Dashboard features and availability will depend on the final platform setup.",
  },
  {
    question: "Is there a guaranteed income?",
    answer:
      "No. Affiliate earnings are not guaranteed. Results depend on many factors, including your effort, audience, marketing approach, customer activity, and the official affiliate program terms.",
  },
];

const highlights = [
  "A simple way to introduce people to our platform",
  "A personal referral link to share",
  "Opportunities to develop marketing skills",
  "A community focused on learning and growth",
];

export default function AffiliateProgramPage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#FBFAF6] text-[#203D2C]">

        {/* =====================================================
            HERO SECTION
        ====================================================== */}
        <section className="relative bg-[#173D2A] text-white">
          <div className="absolute inset-0">
            <div className="absolute -right-40 -top-40 h-[500px] w-[500px] rounded-full bg-[#C7A75B]/10 blur-3xl" />
            <div className="absolute -bottom-48 -left-32 h-[450px] w-[450px] rounded-full bg-[#4D795A]/30 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
          </div>

          <div className="relative mx-auto grid max-w-[1800px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-28 2xl:px-20 2xl:py-36">

            <div className="max-w-3xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D9BD78]/30 bg-white/10 px-4 py-2 text-sm font-medium text-[#E8D49F]">
                <Sparkles size={15} />
                YOUR JOURNEY STARTS HERE
              </div>

              <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl 2xl:text-7xl">
                Share More.
                <span className="block text-[#D9BD78]">
                  Connect More.
                </span>
                <span className="block">Grow Together.</span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg lg:text-xl">
                Turn your connections into opportunities. Discover the
                Start Network Marketing Affiliate Program and build
                something meaningful by sharing products and growing
                your community.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <Link
                  href="/pages/signup"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D9BD78] px-8 py-4 font-semibold text-[#203D2C] transition hover:bg-[#E8D49F]"
                >
                  Become an Affiliate
                  <ArrowRight size={19} />
                </Link>

                <Link
                  href="/pages/how-it-works"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Learn How It Works
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-white/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#D9BD78]" />
                  Beginner Friendly
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#D9BD78]" />
                  Community Focused
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#D9BD78]" />
                  Flexible Approach
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px]">
              <div className="absolute -inset-5 rounded-[40px] bg-[#D9BD78]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#244B35] p-3 shadow-2xl sm:p-5">
                <div className="relative h-[340px] overflow-hidden rounded-[20px] sm:h-[430px] lg:h-[490px]">
                  <Image
                    src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?q=85&w=1400"
                    alt="People working together and building connections"
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B1C]/90 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D9BD78] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#203D2C]">
                      <Users size={14} />
                      Together We Grow
                    </div>

                    <h2 className="max-w-md text-2xl font-bold leading-tight text-white sm:text-3xl">
                      Your connections can create new opportunities.
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-3 gap-2 pt-4 sm:gap-4">
                  {[
                    { icon: Share2, label: "Share" },
                    { icon: Users, label: "Connect" },
                    { icon: TrendingUp, label: "Grow" },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="flex flex-col items-center gap-2 rounded-2xl bg-white/5 px-2 py-4 text-center"
                    >
                      <item.icon size={22} className="text-[#D9BD78]" />
                      <span className="text-xs font-medium text-white/80 sm:text-sm">
                        {item.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="absolute -left-4 top-12 hidden rounded-2xl border border-white/20 bg-white p-4 text-[#203D2C] shadow-xl sm:block lg:-left-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E9F0E7]">
                    <Handshake size={22} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">Build Together</p>
                    <p className="text-xs text-gray-500">
                      Grow your community
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =====================================================
            INTRODUCTION
        ====================================================== */}
        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-2 lg:gap-20">

            <div className="relative">
              <div className="relative h-[350px] overflow-hidden rounded-[28px] sm:h-[460px] lg:h-[550px]">
                <Image
                  src="https://images.unsplash.com/photo-1556761175-b413da4baf72?q=85&w=1400"
                  alt="Team members discussing ideas together"
                  fill
                  unoptimized
                  className="object-cover"
                />
              </div>

              <div className="absolute -bottom-6 right-4 rounded-2xl bg-[#173D2A] p-5 text-white shadow-xl sm:right-8 sm:p-7">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#D9BD78] text-[#203D2C]">
                    <Network size={25} />
                  </div>
                  <div>
                    <p className="text-lg font-bold">One Community</p>
                    <p className="text-sm text-white/65">
                      Shared opportunities
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="pt-5 lg:pt-0">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B18C43]">
                MORE THAN REFERRALS
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Build Connections.
                <span className="block text-[#648B62]">
                  Create Opportunities.
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
                We believe growth becomes more meaningful when people
                learn, share, and move forward together. Our affiliate
                program gives you a way to introduce others to our
                products and platform while developing your own
                communication and marketing skills.
              </p>

              <p className="mt-4 text-base leading-8 text-gray-600">
                Whether you are just starting out or already have a
                community, you can take your first steps at your own
                pace and discover how the platform works.
              </p>

              <div className="mt-8 space-y-4">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#E7EFE3] text-[#527A4E]">
                      <Check size={15} />
                    </div>
                    <p className="text-sm font-medium text-[#405548] sm:text-base">
                      {item}
                    </p>
                  </div>
                ))}
              </div>

              <Link
                href="/pages/about-us"
                className="mt-9 inline-flex items-center gap-2 font-bold text-[#315C3D] transition hover:gap-4"
              >
                Learn About Our Community
                <ArrowRight size={19} />
              </Link>
            </div>

          </div>
        </section>

        {/* =====================================================
            BENEFITS
        ====================================================== */}
        <section className="bg-[#F0F2E9] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="mx-auto max-w-[1600px]">

            <div className="mx-auto mb-14 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B18C43]">
                WHY JOIN US
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                An Opportunity to
                <span className="text-[#648B62]"> Grow Your Way</span>
              </h2>

              <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
                More than sharing links. Develop useful skills, build
                relationships, and become part of a community that
                believes in growing together.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 2xl:gap-7">
              {benefits.map((benefit, index) => (
                <div
                  key={benefit.title}
                  className="group rounded-[24px] border border-[#E4E7DC] bg-white p-7 transition duration-300 hover:-translate-y-2 hover:border-[#C7A75B]/50 hover:shadow-xl sm:p-9"
                >
                  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0E5] text-[#315C3D] transition group-hover:bg-[#173D2A] group-hover:text-[#D9BD78]">
                    <benefit.icon size={27} />
                  </div>

                  <div className="mt-7 flex items-center justify-between">
                    <h3 className="text-xl font-bold">{benefit.title}</h3>
                    <span className="text-sm font-semibold text-[#B7A36E]">
                      0{index + 1}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* =====================================================
            HOW TO GET STARTED
        ====================================================== */}
        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="mx-auto max-w-[1600px]">

            <div className="mx-auto mb-16 max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B18C43]">
                YOUR FIRST STEPS
              </span>

              <h2 className="mt-4 text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
                How to Become an
                <span className="text-[#648B62]"> Affiliate</span>
              </h2>

              <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
                Getting started is straightforward. Follow these steps
                to explore the program and begin building your network.
              </p>
            </div>

            <div className="relative grid gap-8 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
              <div className="absolute left-[12%] right-[12%] top-12 hidden border-t-2 border-dashed border-[#C7D3C2] lg:block" />

              {steps.map((step) => (
                <div key={step.number} className="relative text-center">
                  <div className="relative z-10 mx-auto flex h-24 w-24 items-center justify-center rounded-full border-[7px] border-[#FBFAF6] bg-[#173D2A] text-[#D9BD78] shadow-lg">
                    <step.icon size={32} />
                  </div>

                  <div className="mt-6 text-sm font-bold tracking-widest text-[#B18C43]">
                    STEP {step.number}
                  </div>

                  <h3 className="mt-3 text-xl font-bold">
                    {step.title}
                  </h3>

                  <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-gray-600 sm:text-base">
                    {step.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="mt-14 text-center">
              <Link
                href="/pages/signup"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#173D2A] px-8 py-4 font-semibold text-white transition hover:bg-[#28583A]"
              >
                Start Your Journey
                <ArrowRight size={19} />
              </Link>
            </div>

          </div>
        </section>

        {/* =====================================================
            WHO CAN JOIN
        ====================================================== */}
        <section className="bg-[#173D2A] px-5 py-20 text-white sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-2 lg:gap-20">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#D9BD78]">
                EVERY JOURNEY IS DIFFERENT
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                You Don't Need to Be an Expert to Get Started.
              </h2>

              <p className="mt-6 text-base leading-8 text-white/70 sm:text-lg">
                You do not need a huge audience or years of marketing
                experience. Start with what you know, learn as you go,
                and focus on building genuine relationships.
              </p>

              <div className="mt-9 space-y-5">
                {[
                  {
                    icon: Users,
                    title: "People Who Love Connecting",
                    text: "Enjoy meeting people and introducing them to useful products.",
                  },
                  {
                    icon: Megaphone,
                    title: "Content Creators",
                    text: "Use your social media presence to share products and ideas.",
                  },
                  {
                    icon: Target,
                    title: "People With Personal Goals",
                    text: "Explore a new way to learn, grow, and develop business skills.",
                  },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#D9BD78]">
                      <item.icon size={23} />
                    </div>
                    <div>
                      <h3 className="font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm leading-6 text-white/60">
                        {item.text}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="overflow-hidden rounded-[28px]">
                <Image
                  src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?q=85&w=1400"
                  alt="Friends and community members connecting"
                  width={900}
                  height={700}
                  unoptimized
                  className="h-[350px] w-full object-cover sm:h-[480px]"
                />
              </div>

              <div className="absolute -bottom-6 -left-3 max-w-[280px] rounded-2xl bg-[#D9BD78] p-5 text-[#203D2C] shadow-xl sm:-left-7 sm:p-7">
                <Handshake size={30} />
                <h3 className="mt-3 text-xl font-bold">
                  Grow With People
                </h3>
                <p className="mt-2 text-sm leading-6 text-[#203D2C]/75">
                  Strong relationships are at the heart of every
                  successful community.
                </p>
              </div>
            </div>

          </div>
        </section>

        {/* =====================================================
            WHAT MAKES IT MEANINGFUL
        ====================================================== */}
        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="mx-auto max-w-[1500px]">

            <div className="mx-auto max-w-2xl text-center">
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B18C43]">
                GROW WITH PURPOSE
              </span>

              <h2 className="mt-4 text-3xl font-bold sm:text-4xl lg:text-5xl">
                Make Every Connection
                <span className="text-[#648B62]"> Count</span>
              </h2>

              <p className="mt-5 text-base leading-8 text-gray-600 sm:text-lg">
                The best communities are built on trust, value, and
                genuine connections. Keep these principles at the
                center of your affiliate journey.
              </p>
            </div>

            <div className="mt-14 grid gap-6 md:grid-cols-3">
              {[
                {
                  icon: ShieldCheck,
                  title: "Be Genuine",
                  description:
                    "Recommend products honestly. Focus on helping people make informed decisions rather than making unrealistic promises.",
                },
                {
                  icon: Gift,
                  title: "Share Real Value",
                  description:
                    "Understand the products and explain how they may benefit the people you connect with.",
                },
                {
                  icon: Zap,
                  title: "Keep Learning",
                  description:
                    "Improve your communication, product knowledge, and marketing skills as your experience grows.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-[24px] border border-[#E8E9DF] bg-white p-8 text-center shadow-sm transition hover:-translate-y-1 hover:shadow-lg sm:p-10"
                >
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EAF0E5] text-[#315C3D]">
                    <item.icon size={29} />
                  </div>

                  <h3 className="mt-6 text-xl font-bold">{item.title}</h3>

                  <p className="mt-4 text-sm leading-7 text-gray-600 sm:text-base">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>

          </div>
        </section>

        {/* =====================================================
            AFFILIATE DASHBOARD PREVIEW
        ====================================================== */}
        <section className="bg-[#F0F2E9] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="mx-auto grid max-w-[1500px] items-center gap-12 lg:grid-cols-2 lg:gap-20">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B18C43]">
                YOUR AFFILIATE SPACE
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Keep Your Journey
                <span className="text-[#648B62]"> Organized.</span>
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
                Your affiliate dashboard is designed to bring your
                important affiliate information together in one place.
                It will help you review your referral activity and
                manage your affiliate account.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "Access your personal referral link",
                  "Review your referral activity",
                  "Keep track of your account information",
                  "Stay informed about your affiliate progress",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-[#648B62]"
                    />
                    <span className="text-sm font-medium text-[#405548] sm:text-base">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                href="/pages/signup"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#173D2A] px-8 py-4 font-semibold text-white transition hover:bg-[#28583A]"
              >
                Join the Community
                <ArrowRight size={19} />
              </Link>

              <p className="mt-4 text-xs leading-5 text-gray-500">
                Dashboard features shown here describe the planned
                affiliate experience and may depend on the final
                platform setup.
              </p>
            </div>

            {/* Dashboard visual mockup */}
            <div className="overflow-hidden rounded-[24px] border border-[#DDE2D7] bg-white shadow-2xl">
              <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4 sm:px-7">
                <div>
                  <p className="text-xs font-medium text-gray-400">
                    START NETWORK MARKETING
                  </p>
                  <h3 className="mt-1 font-bold text-[#203D2C]">
                    Affiliate Overview
                  </h3>
                </div>

                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF0E5] text-[#315C3D]">
                  <Users size={20} />
                </div>
              </div>

              <div className="p-5 sm:p-7">
                <div className="rounded-2xl bg-[#173D2A] p-5 text-white sm:p-7">
                  <p className="text-sm text-white/65">
                    Welcome to your affiliate space
                  </p>
                  <h3 className="mt-2 text-2xl font-bold sm:text-3xl">
                    Your Growth Journey
                  </h3>
                  <p className="mt-2 text-sm text-white/65">
                    Your activity, connections, and progress in one place.
                  </p>

                  <div className="mt-6 flex items-center gap-2 text-sm font-medium text-[#D9BD78]">
                    <Sparkles size={16} />
                    Keep Moving Forward
                  </div>
                </div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  {[
                    {
                      icon: Users,
                      label: "Referrals",
                      value: "Your activity",
                    },
                    {
                      icon: Network,
                      label: "Network",
                      value: "Your connections",
                    },
                    {
                      icon: CircleDollarSign,
                      label: "Earnings",
                      value: "Account summary",
                    },
                    {
                      icon: ClipboardList,
                      label: "Activity",
                      value: "Recent updates",
                    },
                  ].map((item) => (
                    <div
                      key={item.label}
                      className="rounded-xl border border-gray-100 bg-[#FBFAF6] p-4"
                    >
                      <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#EAF0E5] text-[#315C3D]">
                        <item.icon size={18} />
                      </div>
                      <p className="mt-3 text-sm font-bold text-[#203D2C]">
                        {item.label}
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        {item.value}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mt-5 rounded-xl border border-dashed border-[#D6DCCF] p-4">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F3EBD8] text-[#9A7838]">
                      <Link2 size={19} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#203D2C]">
                        Your Referral Link
                      </p>
                      <p className="mt-1 truncate text-xs text-gray-400">
                        Available in your affiliate account
                      </p>
                    </div>
                  </div>
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl bg-[#F3F5EF] p-3 text-xs text-gray-500">
                  <ShieldCheck size={16} className="shrink-0 text-[#648B62]" />
                  A visual preview of the planned dashboard experience
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =====================================================
            FAQ SECTION
        ====================================================== */}
        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="mx-auto grid max-w-[1450px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B18C43]">
                GOT QUESTIONS?
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Frequently Asked
                <span className="block text-[#648B62]">Questions</span>
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                Have questions about becoming an affiliate? Find
                answers to some common questions below.
              </p>

              <div className="mt-8 rounded-2xl bg-[#F0F2E9] p-6">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#315C3D]">
                  <Headphones size={23} />
                </div>
                <h3 className="mt-4 text-lg font-bold">
                  Still Need Help?
                </h3>
                <p className="mt-2 text-sm leading-6 text-gray-600">
                  Our team is here to help you understand the platform
                  and get started.
                </p>
                <Link
                  href="/pages/contact"
                  className="mt-5 inline-flex items-center gap-2 font-bold text-[#315C3D] hover:gap-4"
                >
                  Contact Us
                  <ArrowRight size={17} />
                </Link>
              </div>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, index) => {
                const isOpen = openFaq === index;

                return (
                  <div
                    key={faq.question}
                    className={`overflow-hidden rounded-2xl border transition ${
                      isOpen
                        ? "border-[#C7A75B]/50 bg-white shadow-md"
                        : "border-[#E7E8DF] bg-white"
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setOpenFaq(isOpen ? -1 : index)
                      }
                      className="flex w-full items-center justify-between gap-5 px-5 py-5 text-left sm:px-7"
                    >
                      <span className="font-bold text-[#203D2C] sm:text-lg">
                        {faq.question}
                      </span>

                      <ChevronDown
                        size={21}
                        className={`shrink-0 text-[#648B62] transition-transform ${
                          isOpen ? "rotate-180" : ""
                        }`}
                      />
                    </button>

                    <div
                      className={`grid transition-all duration-300 ${
                        isOpen
                          ? "grid-rows-[1fr] opacity-100"
                          : "grid-rows-[0fr] opacity-0"
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 pb-6 text-sm leading-7 text-gray-600 sm:px-7 sm:text-base">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* =====================================================
            FINAL CTA
        ====================================================== */}
        <section className="px-5 pb-20 sm:px-8 lg:px-12 lg:pb-28 2xl:px-20">
          <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[30px] bg-[#173D2A] px-6 py-16 text-center text-white sm:px-12 sm:py-20 lg:py-24">
            <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-[#D9BD78]/10 blur-3xl" />
            <div className="absolute -bottom-48 -right-32 h-96 w-96 rounded-full bg-[#648B62]/30 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D9BD78] text-[#203D2C]">
                <Handshake size={31} />
              </div>

              <h2 className="mt-7 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Your Next Chapter
                <span className="block text-[#D9BD78]">
                  Could Start Today.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                Be part of a community that values connection, learning,
                and growth. Take your first step and explore what the
                Start Network Marketing Affiliate Program has to offer.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <Link
                  href="/pages/signup"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D9BD78] px-9 py-4 font-bold text-[#203D2C] transition hover:bg-[#E8D49F]"
                >
                  Join as an Affiliate
                  <ArrowRight size={19} />
                </Link>

                <Link
                  href="/pages/shop"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-9 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Products
                  <ShoppingBag size={18} />
                </Link>
              </div>

              <p className="mt-6 text-xs text-white/45">
                Affiliate participation and earnings are subject to
                the official program terms and conditions.
              </p>
            </div>
          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}
