
"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Target,
  Eye,
  Heart,
  ShieldCheck,
  Users,
  TrendingUp,
  Handshake,
  Lightbulb,
  Star,
  CheckCircle2,
  Quote,
  Sparkles,
  Globe2,
  Leaf,
} from "lucide-react";

import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

const values = [
  {
    icon: ShieldCheck,
    title: "Trust & Transparency",
    description:
      "We believe strong relationships begin with honesty. We aim to build an environment where customers and partners feel confident and valued.",
  },
  {
    icon: Heart,
    title: "People First",
    description:
      "Our community is at the heart of everything we do. We value every customer, affiliate, and individual who grows with us.",
  },
  {
    icon: Star,
    title: "Quality & Excellence",
    description:
      "We focus on bringing quality products and a thoughtful shopping experience to the people who trust our platform.",
  },
  {
    icon: Lightbulb,
    title: "Learning & Growth",
    description:
      "We encourage people to develop their knowledge, build skills, and discover opportunities through continuous learning.",
  },
  {
    icon: Handshake,
    title: "Teamwork",
    description:
      "We believe meaningful progress happens when people support one another and work toward shared goals.",
  },
  {
    icon: TrendingUp,
    title: "Continuous Improvement",
    description:
      "We are committed to improving our products, services, and community experience as we move forward.",
  },
];

const highlights = [
  {
    number: "01",
    title: "Quality Products",
    description:
      "Discover a collection of products selected with care for everyday needs.",
    icon: Leaf,
  },
  {
    number: "02",
    title: "A Connected Community",
    description:
      "Become part of a community built around sharing, learning, and supporting one another.",
    icon: Users,
  },
  {
    number: "03",
    title: "Growth Opportunities",
    description:
      "Explore affiliate opportunities and develop valuable business and communication skills.",
    icon: TrendingUp,
  },
];

export default function AboutUsPage() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#faf9f5] text-[#263c2d]">

        {/* ==================================================
            HERO SECTION
        ================================================== */}

        <section className="relative overflow-hidden bg-[#173e2a]">
          <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-[#d4b15e]/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#b6d0ad]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-[1800px] items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:px-14 lg:py-28 2xl:px-20 2xl:py-36">

            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d5b56a]/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5c77f]">
                <Sparkles size={14} />
                Get to Know Us
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl 2xl:text-7xl">
                More Than a Platform.
                <span className="mt-2 block text-[#e4c477]">
                  A Community That Grows Together.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
                We bring together quality products, meaningful
                connections, and opportunities for people who believe
                in growing together. Every journey starts with a
                connection, and we are here to make those connections
                count.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-3 rounded-full bg-[#d7b45f] px-7 py-4 text-sm font-bold text-[#173e2a] transition hover:bg-[#edce82]"
                >
                  Explore Our Products
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/affiliate-program"
                  className="inline-flex items-center gap-3 rounded-full border border-white/30 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Become a Partner
                </Link>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rotate-3 rounded-[2rem] border border-white/10" />

              <div className="relative overflow-hidden rounded-[1.8rem]">
                <Image
                  src="https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=1200&q=90"
                  alt="People connecting and spending time together"
                  width={1200}
                  height={900}
                  priority
                  unoptimized
                  className="h-[320px] w-full object-cover sm:h-[420px] lg:h-[500px]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#173e2a]/70 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6 right-6 rounded-2xl border border-white/20 bg-white/90 p-5 backdrop-blur-md sm:bottom-8 sm:left-8 sm:right-8">
                  <p className="text-sm font-bold text-[#244b32]">
                    Growing Together, Every Step of the Way
                  </p>
                  <p className="mt-1 text-xs leading-5 text-gray-500">
                    Building connections through products, people,
                    and possibilities.
                  </p>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ==================================================
            INTRODUCTION / OUR STORY
        ================================================== */}

        <section className="mx-auto grid max-w-[1800px] items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:gap-20 lg:px-14 2xl:px-20 2xl:py-32">

          <div className="relative order-2 md:order-1">
            <div className="absolute -bottom-5 -left-5 h-36 w-36 rounded-3xl bg-[#e8dfc6]" />

            <div className="relative grid grid-cols-2 gap-4">
              <Image
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=800&q=85"
                alt="Team collaborating around a table"
                width={800}
                height={1000}
                unoptimized
                className="mt-10 h-64 w-full rounded-2xl object-cover sm:h-80 lg:h-[420px]"
              />

              <Image
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=800&q=85"
                alt="People working together"
                width={800}
                height={1000}
                unoptimized
                className="h-64 w-full rounded-2xl object-cover sm:h-80 lg:h-[420px]"
              />

              <div className="absolute bottom-5 left-1/2 w-[85%] -translate-x-1/2 rounded-2xl border border-[#e9e5d9] bg-white p-4 shadow-xl sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#edf2e8] text-[#315b3b]">
                    <Users size={21} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#244b32]">
                      People at the Center
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Every connection matters.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="order-1 md:order-2">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b28a3d]">
              Our Story
            </p>

            <h2 className="text-3xl font-bold leading-tight text-[#244b32] sm:text-4xl lg:text-5xl">
              Bringing Products, People & Opportunities Together.
            </h2>

            <p className="mt-6 text-base leading-8 text-gray-600">
              We believe shopping can be more than simply buying
              products. It can be the beginning of a relationship,
              a shared experience, and even a new opportunity.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              That belief inspires us to create a platform where
              customers can discover useful products and individuals
              can explore the world of affiliate marketing within a
              supportive community.
            </p>

            <p className="mt-5 text-base leading-8 text-gray-600">
              Our goal is to make the experience straightforward,
              welcoming, and valuable for everyone who becomes part
              of our journey.
            </p>

            <div className="mt-8">
              <Link
                href="/how-it-works"
                className="inline-flex items-center gap-2 border-b-2 border-[#c6a04d] pb-2 text-sm font-bold text-[#244b32] transition hover:text-[#a17b37]"
              >
                Discover How It Works
                <ArrowRight size={17} />
              </Link>
            </div>
          </div>

        </section>

        {/* ==================================================
            MISSION & VISION
        ================================================== */}

        <section className="bg-[#f0f0e8]">
          <div className="mx-auto max-w-[1800px] px-5 py-16 sm:px-8 md:py-24 lg:px-14 2xl:px-20 2xl:py-28">

            <div className="mx-auto mb-12 max-w-2xl text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b28a3d]">
                Our Purpose
              </p>
              <h2 className="text-3xl font-bold text-[#244b32] sm:text-4xl lg:text-5xl">
                What Drives Us Forward
              </h2>
              <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
                Our mission and vision guide the way we serve
                customers, support partners, and build our community.
              </p>
            </div>

            <div className="grid gap-6 md:grid-cols-2 lg:gap-8">

              <div className="relative overflow-hidden rounded-[2rem] bg-[#244b32] p-8 text-white sm:p-10 lg:p-14">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[30px] border-white/5" />

                <div className="relative">
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#d7b45f] text-[#244b32]">
                    <Target size={27} />
                  </div>

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e4c477]">
                    Our Mission
                  </p>

                  <h3 className="mt-4 text-2xl font-bold sm:text-3xl">
                    Making Quality and Opportunity Accessible.
                  </h3>

                  <p className="mt-5 text-sm leading-8 text-white/70 sm:text-base">
                    Our mission is to create a welcoming platform
                    where people can discover quality products,
                    connect with others, and explore opportunities
                    to develop their skills through affiliate
                    marketing.
                  </p>
                </div>
              </div>

              <div className="relative overflow-hidden rounded-[2rem] border border-[#e5e1d5] bg-white p-8 sm:p-10 lg:p-14">
                <div className="absolute -right-12 -top-12 h-48 w-48 rounded-full border-[30px] border-[#244b32]/5" />

                <div className="relative">
                  <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#e9e1c9] text-[#9c7937]">
                    <Eye size={27} />
                  </div>

                  <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#a17b37]">
                    Our Vision
                  </p>

                  <h3 className="mt-4 text-2xl font-bold text-[#244b32] sm:text-3xl">
                    A Community Where Everyone Can Grow.
                  </h3>

                  <p className="mt-5 text-sm leading-8 text-gray-500 sm:text-base">
                    We envision a connected community where people
                    feel empowered to learn, share, and grow together
                    through meaningful relationships and accessible
                    digital opportunities.
                  </p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* ==================================================
            WHAT MAKES US DIFFERENT
        ================================================== */}

        <section className="mx-auto max-w-[1800px] px-5 py-16 sm:px-8 md:py-24 lg:px-14 2xl:px-20 2xl:py-32">

          <div className="mb-12 max-w-2xl">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b28a3d]">
              Why Choose Us
            </p>
            <h2 className="text-3xl font-bold text-[#244b32] sm:text-4xl lg:text-5xl">
              One Platform. Multiple Possibilities.
            </h2>
            <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
              We bring together a convenient shopping experience
              and a community that encourages people to explore
              new possibilities.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-3 lg:gap-8">
            {highlights.map((item) => {
              const Icon = item.icon;

              return (
                <div
                  key={item.number}
                  className="group rounded-2xl border border-[#e8e5da] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#b8c7ad] hover:shadow-xl hover:shadow-[#244b32]/5 sm:p-9"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#edf1e8] text-[#315b3b] transition group-hover:bg-[#244b32] group-hover:text-white">
                      <Icon size={25} />
                    </div>
                    <span className="text-3xl font-bold text-[#e6e3d8]">
                      {item.number}
                    </span>
                  </div>

                  <h3 className="mt-7 text-xl font-bold text-[#244b32]">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-gray-500">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>

        </section>

        {/* ==================================================
            OUR VALUES
        ================================================== */}

        <section className="bg-white">
          <div className="mx-auto max-w-[1800px] px-5 py-16 sm:px-8 md:py-24 lg:px-14 2xl:px-20 2xl:py-28">

            <div className="mx-auto mb-14 max-w-2xl text-center">
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b28a3d]">
                What We Believe In
              </p>
              <h2 className="text-3xl font-bold text-[#244b32] sm:text-4xl lg:text-5xl">
                The Values Behind Everything We Do
              </h2>
              <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
                These principles shape how we work, how we connect,
                and how we move forward as a community.
              </p>
            </div>

            <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <div key={value.title} className="flex gap-5">
                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#edf1e8] text-[#315b3b]">
                      <Icon size={23} />
                    </div>

                    <div>
                      <h3 className="text-lg font-bold text-[#244b32]">
                        {value.title}
                      </h3>
                      <p className="mt-2 text-sm leading-7 text-gray-500">
                        {value.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </section>

        {/* ==================================================
            COMMUNITY SECTION
        ================================================== */}

        <section className="relative overflow-hidden bg-[#173e2a]">
          <div className="absolute -left-32 top-10 h-80 w-80 rounded-full bg-[#d5b56a]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-[1800px] items-center gap-12 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-24 lg:gap-20 lg:px-14 2xl:px-20 2xl:py-32">

            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#e4c477]">
                Better Together
              </p>

              <h2 className="text-3xl font-bold leading-tight text-white sm:text-4xl lg:text-5xl">
                The Real Strength of Our Platform Is Our People.
              </h2>

              <p className="mt-6 text-sm leading-8 text-white/70 sm:text-base">
                Behind every product, every connection, and every
                opportunity is a person with a story and a goal.
                We want to create an environment where people feel
                welcomed, supported, and encouraged to take their
                next step.
              </p>

              <div className="mt-8 space-y-4">
                {[
                  "A welcoming space for customers and partners",
                  "Opportunities to learn and develop new skills",
                  "A community built around shared progress",
                ].map((item) => (
                  <div
                    key={item}
                    className="flex items-start gap-3 text-sm text-white/85"
                  >
                    <CheckCircle2
                      size={19}
                      className="mt-0.5 shrink-0 text-[#e4c477]"
                    />
                    {item}
                  </div>
                ))}
              </div>

              <Link
                href="/affiliate-program"
                className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#d7b45f] px-7 py-4 text-sm font-bold text-[#173e2a] transition hover:bg-[#edce82]"
              >
                Join Our Community
                <ArrowRight size={18} />
              </Link>
            </div>

            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <Image
                  src="https://images.unsplash.com/photo-1511632765486-a01980e01a18?w=800&q=85"
                  alt="Friends and community members together"
                  width={800}
                  height={900}
                  unoptimized
                  className="h-52 w-full rounded-2xl object-cover sm:h-72 lg:h-80"
                />

                <Image
                  src="https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&q=85"
                  alt="People learning and collaborating"
                  width={800}
                  height={900}
                  unoptimized
                  className="mt-10 h-52 w-full rounded-2xl object-cover sm:h-72 lg:h-80"
                />
              </div>

              <div className="absolute bottom-4 left-1/2 w-[90%] -translate-x-1/2 rounded-2xl border border-white/20 bg-white/95 p-5 shadow-xl sm:bottom-8 sm:p-6">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e9e2cf] text-[#9c7937]">
                    <Globe2 size={23} />
                  </div>
                  <div>
                    <p className="text-sm font-bold text-[#244b32]">
                      One Community, Shared Possibilities
                    </p>
                    <p className="mt-1 text-xs text-gray-500">
                      Every person has a place in our journey.
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* ==================================================
            CLOSING CTA
        ================================================== */}

        <section className="px-5 py-16 sm:px-8 md:py-24 lg:px-14 2xl:px-20">
          <div className="relative mx-auto max-w-[1800px] overflow-hidden rounded-[2rem] bg-[#e9e5d7] px-7 py-14 text-center sm:px-12 lg:py-20">

            <div className="absolute -left-24 -top-24 h-64 w-64 rounded-full bg-[#c6a04d]/15 blur-2xl" />
            <div className="absolute -bottom-24 -right-24 h-64 w-64 rounded-full bg-[#244b32]/10 blur-2xl" />

            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#244b32] text-[#e4c477]">
                <Quote size={25} />
              </div>

              <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#a17b37]">
                Be Part of Something Meaningful
              </p>

              <h2 className="mt-4 text-3xl font-bold leading-tight text-[#244b32] sm:text-4xl lg:text-5xl">
                Your Journey Could Start Right Here.
              </h2>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-gray-600 sm:text-base">
                Whether you are here to discover great products or
                explore new opportunities, we would love to have
                you as part of our growing community.
              </p>

              <div className="mt-9 flex flex-wrap justify-center gap-4">
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-3 rounded-full bg-[#244b32] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#356143]"
                >
                  Start Shopping
                  <ArrowRight size={18} />
                </Link>

                <Link
                  href="/affiliate-program"
                  className="inline-flex items-center gap-3 rounded-full border border-[#244b32]/20 px-7 py-4 text-sm font-bold text-[#244b32] transition hover:bg-white"
                >
                  Explore Affiliate Program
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
