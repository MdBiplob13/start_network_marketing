
"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Clock3,
  Headphones,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Sparkles,
  User,
} from "lucide-react";

const contactMethods = [
  {
    icon: Mail,
    title: "Email Us",
    description: "Send us your questions anytime.",
    value: "support@startnetworkmarketing.com",
    action: "mailto:support@startnetworkmarketing.com",
    actionLabel: "Send an email",
  },
  {
    icon: Phone,
    title: "Call Our Team",
    description: "Talk to our team for assistance.",
    value: "+880 1XXX-XXXXXX",
    action: "tel:+8801XXXXXXXXX",
    actionLabel: "Call us",
  },
  {
    icon: MessageCircle,
    title: "General Support",
    description: "Have a question about our platform?",
    value: "We're here to help",
    action: "/pages/how-it-works",
    actionLabel: "Learn more",
  },
];

const faqs = [
  {
    question: "How can I become a member?",
    answer:
      "You can get started by visiting our signup page and following the registration process. Once your account is created, you can explore the platform and its available features.",
  },
  {
    question: "How can I learn about the affiliate program?",
    answer:
      "Visit our Affiliate Program page to understand how referrals work, how to get started, and what opportunities are available through the platform.",
  },
  {
    question: "Where can I find product information?",
    answer:
      "Visit our Shop page to explore the available products. Each product listing can provide more details to help you understand what is available.",
  },
  {
    question: "How can I get help with my account?",
    answer:
      "You can contact our support team using the form on this page. Include a short description of your issue so the team can understand your question.",
  },
];

const subjectOptions = [
  "General Inquiry",
  "Product Information",
  "Order Support",
  "Affiliate Program",
  "Account Assistance",
  "Partnership Opportunity",
  "Other",
];

export default function ContactPage() {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    subject: "General Inquiry",
    message: "",
  });

  const [openFaq, setOpenFaq] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (submitted) {
      setSubmitted(false);
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Frontend demo only: no API request or email is sent.
    console.log("Contact form submission:", formData);

    setSubmitted(true);

    setFormData({
      fullName: "",
      email: "",
      phone: "",
      subject: "General Inquiry",
      message: "",
    });
  };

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
            <div className="absolute -bottom-40 -left-32 h-[450px] w-[450px] rounded-full bg-[#648B62]/20 blur-3xl" />
            <div className="absolute inset-0 opacity-[0.07] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />
          </div>

          <div className="relative mx-auto grid max-w-[1800px] items-center gap-12 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-2 lg:gap-16 lg:px-12 lg:py-28 2xl:px-20 2xl:py-36">

            <div className="max-w-3xl">
              <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D9BD78]/30 bg-white/10 px-4 py-2 text-sm font-medium text-[#E8D49F]">
                <Sparkles size={15} />
                WE WOULD LOVE TO HEAR FROM YOU
              </div>

              <h1 className="text-4xl font-bold leading-[1.15] tracking-tight sm:text-5xl lg:text-6xl 2xl:text-7xl">
                Let's Start a
                <span className="block text-[#D9BD78]">
                  Conversation.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-base leading-8 text-white/75 sm:text-lg lg:text-xl">
                Have a question, need assistance, or want to learn more
                about our platform? We're here to listen, help, and
                make your experience better.
              </p>

              <div className="mt-9 flex flex-col gap-4 sm:flex-row">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D9BD78] px-8 py-4 font-semibold text-[#203D2C] transition hover:bg-[#E8D49F]"
                >
                  Send Us a Message
                  <ArrowRight size={19} />
                </a>

                <Link
                  href="/pages/how-it-works"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-8 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Our Platform
                  <ArrowUpRight size={18} />
                </Link>
              </div>

              <div className="mt-10 flex flex-wrap gap-x-7 gap-y-4 text-sm text-white/70">
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#D9BD78]" />
                  Friendly Support
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#D9BD78]" />
                  Helpful Guidance
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 size={17} className="text-[#D9BD78]" />
                  We're Listening
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-[650px]">
              <div className="absolute -inset-5 rounded-[40px] bg-[#D9BD78]/10 blur-2xl" />

              <div className="relative overflow-hidden rounded-[28px] border border-white/15 bg-[#244B35] p-3 shadow-2xl sm:p-5">
                <div className="relative h-[340px] overflow-hidden rounded-[20px] sm:h-[430px] lg:h-[490px]">
                  <Image
                    src="https://images.unsplash.com/photo-1525186402429-b4ff38bedec6?q=85&w=1400"
                    alt="Friendly customer support conversation"
                    fill
                    priority
                    unoptimized
                    className="object-cover"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#102B1C]/90 via-transparent to-transparent" />

                  <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
                    <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-[#D9BD78] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#203D2C]">
                      <MessageCircle size={14} />
                      Let's Talk
                    </div>

                    <h2 className="max-w-md text-2xl font-bold leading-tight text-white sm:text-3xl">
                      Every great connection starts with a conversation.
                    </h2>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-4">
                  <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9BD78] text-[#203D2C]">
                      <Headphones size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        We're Here
                      </p>
                      <p className="text-xs text-white/60">
                        To support you
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 rounded-2xl bg-white/5 p-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#D9BD78] text-[#203D2C]">
                      <MessageCircle size={20} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">
                        Your Voice
                      </p>
                      <p className="text-xs text-white/60">
                        Matters to us
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="absolute -left-4 top-12 hidden rounded-2xl border border-white/20 bg-white p-4 text-[#203D2C] shadow-xl sm:block lg:-left-10">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#EAF0E5]">
                    <HeartIcon />
                  </div>
                  <div>
                    <p className="text-sm font-bold">People First</p>
                    <p className="text-xs text-gray-500">
                      Always here to help
                    </p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </section>

        {/* =====================================================
            CONTACT METHODS
        ====================================================== */}
        <section className="relative z-10 -mt-1 px-5 sm:px-8 lg:px-12">
          <div className="mx-auto grid max-w-[1500px] gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
            {contactMethods.map((method) => (
              <div
                key={method.title}
                className="rounded-[22px] border border-[#E8E9DF] bg-white p-6 shadow-lg shadow-[#203D2C]/5 transition hover:-translate-y-1 hover:shadow-xl sm:p-8"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EAF0E5] text-[#315C3D]">
                  <method.icon size={26} />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  {method.title}
                </h3>

                <p className="mt-2 text-sm leading-6 text-gray-500">
                  {method.description}
                </p>

                <p className="mt-5 break-words font-semibold text-[#315C3D]">
                  {method.value}
                </p>

                <a
                  href={method.action}
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#B18C43] transition hover:gap-4"
                >
                  {method.actionLabel}
                  <ArrowRight size={17} />
                </a>
              </div>
            ))}
          </div>
        </section>

        {/* =====================================================
            CONTACT FORM + INFORMATION
        ====================================================== */}
        <section
          id="contact-form"
          className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20"
        >
          <div className="mx-auto grid max-w-[1500px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            {/* Left information */}
            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B18C43]">
                GET IN TOUCH
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
                Tell Us How
                <span className="block text-[#648B62]">
                  We Can Help.
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600 sm:text-lg">
                We believe good communication builds strong
                relationships. Whether you're a customer, a potential
                affiliate, or simply curious about what we do, we'd
                love to hear from you.
              </p>

              <div className="mt-10 space-y-7">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E5] text-[#315C3D]">
                    <Mail size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold">Email Address</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      support@startnetworkmarketing.com
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E5] text-[#315C3D]">
                    <Clock3 size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold">Support Hours</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Please contact us for current support availability.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E5] text-[#315C3D]">
                    <MapPin size={22} />
                  </div>
                  <div>
                    <h3 className="font-bold">Our Location</h3>
                    <p className="mt-1 text-sm text-gray-500">
                      Contact us for business and location information.
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-10 overflow-hidden rounded-[22px] bg-[#F0F2E9] p-6 sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#315C3D]">
                  <ShieldCheck size={24} />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  Your Message Matters
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-600">
                  We want to understand your questions and provide
                  useful guidance. Please share enough detail so we
                  can understand what you need.
                </p>
              </div>
            </div>

            {/* Right contact form */}
            <div className="rounded-[26px] border border-[#E8E9DF] bg-white p-6 shadow-xl shadow-[#203D2C]/5 sm:p-9 lg:p-11">
              <div className="mb-8">
                <span className="text-sm font-bold uppercase tracking-[0.15em] text-[#B18C43]">
                  SEND A MESSAGE
                </span>

                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                  We'd Love to Hear From You
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  Fill out the form below and tell us a little about
                  what you're looking for.
                </p>
              </div>

              {submitted && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-800"
                >
                  <CheckCircle2
                    size={21}
                    className="mt-0.5 shrink-0"
                  />
                  <div>
                    <p className="font-bold">
                      Demo submission successful!
                    </p>
                    <p className="mt-1 text-sm leading-6">
                      Your form data was logged in the browser console.
                      No message has been sent to a server.
                    </p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid gap-6 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="fullName"
                      className="mb-2 block text-sm font-semibold text-[#405548]"
                    >
                      Full Name <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <User
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        id="fullName"
                        name="fullName"
                        type="text"
                        required
                        value={formData.fullName}
                        onChange={handleChange}
                        placeholder="Enter your full name"
                        className="w-full rounded-xl border border-[#E2E5DC] bg-[#FBFAF6] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#648B62] focus:bg-white focus:ring-4 focus:ring-[#648B62]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="email"
                      className="mb-2 block text-sm font-semibold text-[#405548]"
                    >
                      Email Address <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <Mail
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        id="email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-[#E2E5DC] bg-[#FBFAF6] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#648B62] focus:bg-white focus:ring-4 focus:ring-[#648B62]/10"
                      />
                    </div>
                  </div>

                </div>

                <div className="grid gap-6 sm:grid-cols-2">

                  <div>
                    <label
                      htmlFor="phone"
                      className="mb-2 block text-sm font-semibold text-[#405548]"
                    >
                      Phone Number
                    </label>

                    <div className="relative">
                      <Phone
                        size={18}
                        className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                      <input
                        id="phone"
                        name="phone"
                        type="tel"
                        value={formData.phone}
                        onChange={handleChange}
                        placeholder="Enter your phone number"
                        className="w-full rounded-xl border border-[#E2E5DC] bg-[#FBFAF6] py-3.5 pl-11 pr-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#648B62] focus:bg-white focus:ring-4 focus:ring-[#648B62]/10"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="subject"
                      className="mb-2 block text-sm font-semibold text-[#405548]"
                    >
                      Subject <span className="text-red-500">*</span>
                    </label>

                    <div className="relative">
                      <select
                        id="subject"
                        name="subject"
                        required
                        value={formData.subject}
                        onChange={handleChange}
                        className="w-full appearance-none rounded-xl border border-[#E2E5DC] bg-[#FBFAF6] px-4 py-3.5 pr-11 text-sm text-[#405548] outline-none transition focus:border-[#648B62] focus:bg-white focus:ring-4 focus:ring-[#648B62]/10"
                      >
                        {subjectOptions.map((subject) => (
                          <option key={subject} value={subject}>
                            {subject}
                          </option>
                        ))}
                      </select>

                      <ChevronDown
                        size={18}
                        className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-400"
                      />
                    </div>
                  </div>

                </div>

                <div>
                  <label
                    htmlFor="message"
                    className="mb-2 block text-sm font-semibold text-[#405548]"
                  >
                    Your Message <span className="text-red-500">*</span>
                  </label>

                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={6}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell us how we can help you..."
                    className="w-full resize-y rounded-xl border border-[#E2E5DC] bg-[#FBFAF6] px-4 py-4 text-sm outline-none transition placeholder:text-gray-400 focus:border-[#648B62] focus:bg-white focus:ring-4 focus:ring-[#648B62]/10"
                  />
                </div>

                <div className="flex items-start gap-3">
                  <ShieldCheck
                    size={18}
                    className="mt-0.5 shrink-0 text-[#648B62]"
                  />
                  <p className="text-xs leading-6 text-gray-500">
                    Please do not include passwords or sensitive
                    account information in your message.
                  </p>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-3 rounded-full bg-[#173D2A] px-8 py-4 font-bold text-white transition hover:bg-[#28583A] sm:w-auto"
                >
                  Send Message
                  <Send size={18} />
                </button>
              </form>
            </div>

          </div>
        </section>

        {/* =====================================================
            FAQ SECTION
        ====================================================== */}
        <section className="bg-[#F0F2E9] px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="mx-auto grid max-w-[1450px] gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">

            <div>
              <span className="text-sm font-bold uppercase tracking-[0.2em] text-[#B18C43]">
                QUICK ANSWERS
              </span>

              <h2 className="mt-4 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                Before You
                <span className="block text-[#648B62]">
                  Send a Message.
                </span>
              </h2>

              <p className="mt-6 text-base leading-8 text-gray-600">
                You might find the answer you're looking for in our
                frequently asked questions.
              </p>

              <Link
                href="/pages/how-it-works"
                className="mt-8 inline-flex items-center gap-2 font-bold text-[#315C3D] transition hover:gap-4"
              >
                Explore How It Works
                <ArrowRight size={18} />
              </Link>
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
                        : "border-[#E1E5DB] bg-white"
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
        <section className="px-5 py-20 sm:px-8 lg:px-12 lg:py-28 2xl:px-20">
          <div className="relative mx-auto max-w-[1600px] overflow-hidden rounded-[30px] bg-[#173D2A] px-6 py-16 text-center text-white sm:px-12 sm:py-20 lg:py-24">
            <div className="absolute -left-32 -top-40 h-96 w-96 rounded-full bg-[#D9BD78]/10 blur-3xl" />
            <div className="absolute -bottom-48 -right-32 h-96 w-96 rounded-full bg-[#648B62]/30 blur-3xl" />

            <div className="absolute inset-0 opacity-[0.06] [background-image:radial-gradient(#ffffff_1px,transparent_1px)] [background-size:24px_24px]" />

            <div className="relative mx-auto max-w-3xl">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#D9BD78] text-[#203D2C]">
                <MessageCircle size={30} />
              </div>

              <h2 className="mt-7 text-3xl font-bold leading-tight sm:text-4xl lg:text-5xl">
                We're Just a
                <span className="block text-[#D9BD78]">
                  Message Away.
                </span>
              </h2>

              <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/70 sm:text-lg">
                Your questions, ideas, and feedback help us build a
                better experience. Don't hesitate to reach out.
              </p>

              <div className="mt-9 flex flex-col justify-center gap-4 sm:flex-row">
                <a
                  href="#contact-form"
                  className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D9BD78] px-9 py-4 font-bold text-[#203D2C] transition hover:bg-[#E8D49F]"
                >
                  Contact Our Team
                  <ArrowRight size={19} />
                </a>

                <Link
                  href="/pages/shop"
                  className="inline-flex items-center justify-center gap-3 rounded-full border border-white/30 px-9 py-4 font-semibold text-white transition hover:bg-white/10"
                >
                  Explore Products
                  <ArrowUpRight size={18} />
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

// Small decorative icon for the hero card.
function HeartIcon() {
  return <Sparkles size={22} />;
}
