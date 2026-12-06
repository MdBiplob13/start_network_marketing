
"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronRight,
  Star,
  ShoppingBag,
  Users,
  TrendingUp,
  ShieldCheck,
  Truck,
  Headphones,
  Award,
  Wallet,
  Network,
  Handshake,
  Quote,
  Sparkles,
} from "lucide-react";



// ==========================================
// DEMO DATA
// All data below is local frontend demo data.
// ==========================================

const categories = [
  {
    name: "Health & Wellness",
    count: "12 Products",
    image:
      "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=700",
  },
  {
    name: "Beauty & Skincare",
    count: "18 Products",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=700",
  },
  {
    name: "Food & Nutrition",
    count: "15 Products",
    image:
      "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=700",
  },
  {
    name: "Lifestyle Products",
    count: "10 Products",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=700",
  },
];

const products = [
  {
    id: 1,
    name: "Premium Herbal Wellness",
    category: "Health & Wellness",
    price: 1250,
    oldPrice: 1500,
    rating: 4.9,
    reviews: 124,
    badge: "BEST SELLER",
    image:
      "https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=800",
  },
  {
    id: 2,
    name: "Natural Skin Care Collection",
    category: "Beauty & Skincare",
    price: 1850,
    oldPrice: 2200,
    rating: 4.8,
    reviews: 98,
    badge: "POPULAR",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800",
  },
  {
    id: 3,
    name: "Organic Nutrition Package",
    category: "Food & Nutrition",
    price: 950,
    oldPrice: 1150,
    rating: 4.9,
    reviews: 76,
    badge: "NEW",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800",
  },
  {
    id: 4,
    name: "Daily Essential Collection",
    category: "Lifestyle",
    price: 1450,
    oldPrice: 1750,
    rating: 4.7,
    reviews: 65,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800",
  },
];

const testimonials = [
  {
    name: "Sarah Ahmed",
    role: "Happy Customer",
    image:
      "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200",
    review:
      "I love the quality of the products. Everything feels carefully selected, and the shopping experience has been wonderful.",
    rating: 5,
  },
  {
    name: "Rahim Hossain",
    role: "Business Partner",
    image:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200",
    review:
      "Joining this community gave me an opportunity to learn new things, connect with people, and build something meaningful.",
    rating: 5,
  },
  {
    name: "Nusrat Jahan",
    role: "Happy Customer",
    image:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=200",
    review:
      "Great products, friendly support, and a community that genuinely cares. I am happy to be part of this journey.",
    rating: 5,
  },
];

const teamMembers = [
  {
    name: "Alex Morgan",
    role: "Business Director",
    image:
      "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=500",
  },
  {
    name: "Sophia Williams",
    role: "Marketing Manager",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=500",
  },
  {
    name: "Daniel Smith",
    role: "Community Manager",
    image:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=500",
  },
  {
    name: "Emma Johnson",
    role: "Customer Relations",
    image:
      "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=500",
  },
];

const faqs = [
  {
    question: "What is Start Network Marketing?",
    answer:
      "Start Network Marketing is a product-focused business platform where customers can shop for products and interested individuals can explore opportunities to promote products and grow a business network.",
  },
  {
    question: "How can I become a business partner?",
    answer:
      "You can register through our Join Now page. The registration experience shown in this frontend demo is illustrative and does not create a real account.",
  },
  {
    question: "Can I purchase products without becoming an affiliate?",
    answer:
      "Yes! Customers can browse and purchase products without joining the affiliate program.",
  },
  {
    question: "How does the affiliate program work?",
    answer:
      "Partners can share product recommendations and referral links. Actual commission structures and eligibility rules will be defined when the business system is implemented.",
  },
  {
    question: "How can I get customer support?",
    answer:
      "You can reach our support team through the Contact page or the contact information provided on the website.",
  },
];

// ==========================================
// REUSABLE SECTION HEADING
// ==========================================

function SectionHeading({ label, title, description, center = true }) {
  return (
    <div
      className={`mb-12 max-w-2xl ${
        center ? "mx-auto text-center" : "text-left"
      }`}
    >
      <p className="mb-3 inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[3px] text-[#B38B37]">
        <span className="h-px w-7 bg-[#B38B37]" />
        {label}
        <span className="h-px w-7 bg-[#B38B37]" />
      </p>

      <h2 className="text-3xl font-extrabold leading-tight text-[#174C36] sm:text-4xl lg:text-[42px] 2xl:text-5xl 3xl:text-6xl">
        {title}
      </h2>

      {description && (
        <p className="mt-4 text-sm leading-7 text-gray-500 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

// ==========================================
// HOMEPAGE
// ==========================================

export default function HomePage() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <main className="overflow-hidden bg-white text-gray-800">

      {/* ==================================
          HERO SECTION
      ================================== */}

      <section className="relative overflow-hidden bg-[#F5F7F0]">

        {/* Decorative backgrounds */}
        <div className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-[#DCE9D8] opacity-60 blur-3xl" />

        <div className="absolute -bottom-32 -left-32 h-96 w-96 rounded-full bg-[#E9DDBD] opacity-40 blur-3xl" />

        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 py-16 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:py-24 2xl:py-32">

          {/* Hero Content */}
          <div className="relative z-10">

            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#D8C99F] bg-white/70 px-4 py-2 text-xs font-semibold text-[#174C36]">
              <Sparkles size={15} className="text-[#B38B37]" />
              A Better Way to Shop, Connect & Grow
            </div>

            <h1 className="text-4xl font-extrabold leading-[1.15] tracking-tight text-[#174C36] sm:text-5xl lg:text-[62px] 2xl:text-7xl 3xl:text-8xl">
              Grow Together.
              <br />
              <span className="text-[#B38B37]">
                Succeed Together.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-base leading-8 text-gray-600 sm:text-lg">
              Discover quality products, connect with a growing community,
              and explore opportunities to build your own business journey.
              Your next opportunity starts here.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                href="/shop"
                className="group inline-flex items-center gap-3 rounded-full bg-[#174C36] px-7 py-4 text-sm font-bold text-white shadow-lg shadow-[#174C36]/15 transition hover:-translate-y-1 hover:bg-[#236448]"
              >
                Explore Products
                <ArrowRight
                  size={18}
                  className="transition group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="/affiliate-program"
                className="inline-flex items-center gap-3 rounded-full border border-[#174C36]/30 bg-white px-7 py-4 text-sm font-bold text-[#174C36] transition hover:border-[#174C36] hover:bg-[#174C36] hover:text-white"
              >
                Join Our Network
                <ArrowUpRight size={18} />
              </Link>

            </div>

            {/* Hero Trust */}
            <div className="mt-12 flex flex-wrap items-center gap-5 border-t border-[#174C36]/10 pt-7">

              <div className="flex -space-x-3">
                {[
                  "photo-1534528741775-53994a69daeb",
                  "photo-1500648767791-00dcc994a43e",
                  "photo-1531123897727-8f129e1688ce",
                  "photo-1506794778202-cad84cf45f1d",
                ].map((person) => (
                  <img
                    key={person}
                    src={`https://images.unsplash.com/${person}?w=100`}
                    alt="Community member"
                    className="h-10 w-10 rounded-full border-2 border-white object-cover"
                  />
                ))}
              </div>

              <div>
                <div className="flex items-center gap-1 text-[#B38B37]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={13} fill="currentColor" />
                  ))}
                </div>
                <p className="mt-1 text-xs text-gray-500">
                  Built around people and possibilities
                </p>
              </div>

            </div>
          </div>

          {/* Hero Image */}
          <div className="relative mx-auto w-full max-w-xl 2xl:max-w-2xl 3xl:max-w-3xl">

            <div className="absolute -right-5 -top-5 h-full w-full rounded-[40px] border-2 border-[#B38B37]/30" />

            <div className="relative overflow-hidden rounded-[35px] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1521737711867-e3b97375f902?w=1200"
                alt="People working and growing together"
                className="h-[420px] w-full object-cover sm:h-[540px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#123D2C]/70 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 right-8 text-white">
                <p className="text-xs font-bold uppercase tracking-[3px] text-[#E8C66A]">
                  One Community. Many Possibilities.
                </p>
                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                  Your Journey Starts With Us.
                </h3>
              </div>
            </div>

            {/* Floating card */}
            <div className="absolute -bottom-7 -left-4 flex items-center gap-4 rounded-2xl bg-white p-5 shadow-xl sm:-left-10">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF1E8] text-[#174C36]">
                <Handshake size={25} />
              </div>
              <div>
                <p className="text-sm font-bold text-[#174C36]">
                  Grow With Community
                </p>
                <p className="mt-1 text-xs text-gray-500">
                  Together, we move forward
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* ==================================
          TRUST FEATURES
      ================================== */}

      <section className="border-b border-gray-100 bg-white py-8">
        <div className="mx-auto grid w-full max-w-[1800px] grid-cols-2 gap-7 px-5 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-10 2xl:gap-12 2xl:px-16 3xl:px-20">

          {[
            {
              icon: ShieldCheck,
              title: "Quality Products",
              desc: "Carefully selected",
            },
            {
              icon: Truck,
              title: "Reliable Delivery",
              desc: "Convenient shopping",
            },
            {
              icon: Headphones,
              title: "Friendly Support",
              desc: "Here to help",
            },
            {
              icon: Handshake,
              title: "Growing Together",
              desc: "A connected community",
            },
          ].map((item) => (
            <div key={item.title} className="flex items-center gap-3">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F0F4ED] text-[#174C36]">
                <item.icon size={23} />
              </div>

              <div>
                <h3 className="text-sm font-bold text-[#174C36]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs text-gray-500">
                  {item.desc}
                </p>
              </div>
            </div>
          ))}

        </div>
      </section>

      {/* ==================================
          CATEGORIES
      ================================== */}

      <section className="bg-white py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-10 2xl:px-16 3xl:px-20">

          <SectionHeading
            label="Explore Our Collection"
            title="Shop by Category"
            description="Discover products selected to bring quality, convenience, and value to your everyday life."
          />

          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-8">

            {categories.map((category, index) => (
              <Link
                href="/shop"
                key={category.name}
                className="group relative overflow-hidden rounded-2xl bg-[#F4F5F0]"
              >
                <div className="h-72 overflow-hidden">
                  <img
                    src={category.image}
                    alt={category.name}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="absolute inset-0 bg-gradient-to-t from-[#102F23]/90 via-[#102F23]/10 to-transparent" />

                <div className="absolute bottom-0 left-0 right-0 flex items-end justify-between p-6 text-white">
                  <div>
                    <h3 className="text-xl font-bold">
                      {category.name}
                    </h3>
                    <p className="mt-2 text-xs text-white/70">
                      {category.count}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[#174C36] transition group-hover:bg-[#D9B65B]">
                    <ArrowUpRight size={20} />
                  </div>
                </div>
              </Link>
            ))}

          </div>

          <div className="mt-10 text-center">
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#174C36] transition hover:text-[#B38B37]"
            >
              View All Categories
              <ArrowRight size={17} />
            </Link>
          </div>

        </div>
      </section>

      {/* ==================================
          FEATURED PRODUCTS
      ================================== */}

      <section className="bg-[#F6F7F3] py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-10 2xl:px-16 3xl:px-20">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#B38B37]">
                Our Selection
              </p>

              <h2 className="text-3xl font-extrabold text-[#174C36] sm:text-4xl">
                Featured Products
              </h2>

              <p className="mt-3 max-w-lg text-sm leading-7 text-gray-500">
                Explore some of our popular selections and find something
                you will love.
              </p>
            </div>

            <Link
              href="/shop"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#174C36] hover:text-[#B38B37]"
            >
              View All Products
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-8 2xl:gap-8">

            {products.map((product) => (
              <div
                key={product.id}
                className="group overflow-hidden rounded-2xl border border-gray-100 bg-white transition duration-300 hover:-translate-y-2 hover:shadow-xl"
              >
                <Link href={`/shop/product-${product.id}`}>
                  <div className="relative h-64 overflow-hidden bg-gray-100">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    {product.badge && (
                      <span className="absolute left-4 top-4 rounded-full bg-[#174C36] px-3 py-1.5 text-[10px] font-bold tracking-wider text-white">
                        {product.badge}
                      </span>
                    )}
                  </div>
                </Link>

                <div className="p-5">

                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#B38B37]">
                    {product.category}
                  </p>

                  <Link href={`/shop/product-${product.id}`}>
                    <h3 className="mt-2 min-h-12 text-base font-bold text-[#174C36] transition hover:text-[#B38B37]">
                      {product.name}
                    </h3>
                  </Link>

                  <div className="mt-2 flex items-center gap-2">
                    <div className="flex items-center gap-1 text-[#D5A83F]">
                      <Star size={14} fill="currentColor" />
                      <span className="text-xs font-bold text-gray-700">
                        {product.rating}
                      </span>
                    </div>
                    <span className="text-xs text-gray-400">
                      ({product.reviews} reviews)
                    </span>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-gray-100 pt-4">
                    <div>
                      <p className="text-lg font-extrabold text-[#174C36]">
                        ৳{product.price.toLocaleString("en-BD")}
                      </p>
                      <p className="text-xs text-gray-400 line-through">
                        ৳{product.oldPrice.toLocaleString("en-BD")}
                      </p>
                    </div>

                    <Link
                      href={`/shop/product-${product.id}`}
                      className="flex h-11 w-11 items-center justify-center rounded-full bg-[#174C36] text-white transition hover:bg-[#B38B37]"
                      aria-label={`View ${product.name}`}
                    >
                      <ShoppingBag size={19} />
                    </Link>
                  </div>

                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ==================================
          ABOUT US
      ================================== */}

      <section className="overflow-hidden bg-white py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto grid w-full max-w-[1800px] items-center gap-16 px-5 sm:px-8 lg:grid-cols-2 lg:px-10 2xl:gap-24 2xl:px-16 3xl:px-20">

          <div className="relative">

            <div className="grid grid-cols-2 gap-4">
              <img
                src="https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=700"
                alt="Modern workspace"
                className="mt-10 h-64 w-full rounded-2xl object-cover sm:h-80"
              />

              <img
                src="https://images.unsplash.com/photo-1556761175-b413da4baf72?w=700"
                alt="Team collaboration"
                className="h-64 w-full rounded-2xl object-cover sm:h-80"
              />
            </div>

            <div className="absolute -bottom-6 left-1/2 flex w-60 -translate-x-1/2 items-center gap-3 rounded-2xl bg-[#174C36] p-5 text-white shadow-xl sm:left-1/2">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D9B65B] text-[#174C36]">
                <Users size={25} />
              </div>
              <div>
                <p className="text-lg font-bold">One Community</p>
                <p className="text-xs text-white/70">One Shared Vision</p>
              </div>
            </div>

          </div>

          <div className="pt-8 lg:pt-0">

            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#B38B37]">
              Who We Are
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-[#174C36] sm:text-4xl lg:text-5xl">
              More Than a Store.
              <br />
              <span className="text-[#B38B37]">
                A Community of Growth.
              </span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-500">
              We believe that meaningful growth begins when people
              come together. Our platform brings products, people,
              and business opportunities into one connected experience.
            </p>

            <p className="mt-4 text-sm leading-8 text-gray-500">
              Whether you are looking for quality products or exploring
              a new business opportunity, we aim to provide a welcoming
              environment where you can learn, connect, and move forward.
            </p>

            <div className="mt-8 space-y-4">

              {[
                "A customer-focused shopping experience",
                "A supportive business community",
                "Opportunities to learn and develop",
                "A commitment to long-term relationships",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <CheckCircle2
                    size={20}
                    className="shrink-0 text-[#B38B37]"
                  />
                  <p className="text-sm font-medium text-gray-700">
                    {item}
                  </p>
                </div>
              ))}

            </div>

            <Link
              href="/about-us"
              className="mt-10 inline-flex items-center gap-3 rounded-full bg-[#174C36] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#B38B37]"
            >
              Discover Our Story
              <ArrowRight size={18} />
            </Link>

          </div>
        </div>
      </section>

      {/* ==================================
          HOW IT WORKS
      ================================== */}

      <section className="bg-[#174C36] py-20 text-white sm:py-24">
        <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-10 2xl:px-16 3xl:px-20">

          <SectionHeading
            label="Simple & Accessible"
            title="How Does It Work?"
            description="Getting started is simple. Explore our products, become part of our community, and take your next step."
          />

          <div className="grid gap-8 lg:grid-cols-3">

            {[
              {
                number: "01",
                icon: ShoppingBag,
                title: "Explore & Discover",
                desc: "Browse our product collection and discover items that match your needs.",
              },
              {
                number: "02",
                icon: Users,
                title: "Join Our Community",
                desc: "Register as a customer or explore the business partner opportunity.",
              },
              {
                number: "03",
                icon: TrendingUp,
                title: "Learn & Grow",
                desc: "Share products, connect with people, and develop your business journey.",
              },
            ].map((step) => (
              <div
                key={step.number}
                className="relative rounded-2xl border border-white/15 bg-white/[0.06] p-8 transition hover:-translate-y-2 hover:bg-white/[0.10]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-14 w-14 items-center justify-center rounded-xl bg-[#D9B65B] text-[#174C36]">
                    <step.icon size={26} />
                  </div>
                  <span className="text-4xl font-extrabold text-white/15">
                    {step.number}
                  </span>
                </div>

                <h3 className="mt-8 text-xl font-bold">
                  {step.title}
                </h3>

                <p className="mt-4 text-sm leading-7 text-white/65">
                  {step.desc}
                </p>

                <div className="mt-7 h-1 w-12 rounded-full bg-[#D9B65B]" />
              </div>
            ))}

          </div>

          <div className="mt-12 text-center">
            <Link
              href="/how-it-works"
              className="inline-flex items-center gap-3 rounded-full bg-[#D9B65B] px-8 py-4 text-sm font-bold text-[#174C36] transition hover:bg-white"
            >
              Learn More
              <ArrowRight size={18} />
            </Link>
          </div>

        </div>
      </section>

      {/* ==================================
          BUSINESS OPPORTUNITY
      ================================== */}

      <section className="bg-[#F5F4ED] py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto grid w-full max-w-[1800px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:px-10 2xl:gap-24 2xl:px-16 3xl:px-20">

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#B38B37]">
              Build Something Meaningful
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-[#174C36] sm:text-4xl lg:text-5xl">
              Your Ambition.
              <br />
              Your Network.
              <br />
              <span className="text-[#B38B37]">Your Journey.</span>
            </h2>

            <p className="mt-7 text-base leading-8 text-gray-600">
              Have you ever wanted to explore a business opportunity
              built around products, relationships, and community?
              Start your journey with people who believe in growing
              together.
            </p>

            <div className="mt-8 grid grid-cols-2 gap-5">

              <div className="rounded-xl border border-[#174C36]/10 bg-white p-5">
                <Network size={25} className="text-[#B38B37]" />
                <h3 className="mt-4 font-bold text-[#174C36]">
                  Build Connections
                </h3>
                <p className="mt-2 text-xs leading-6 text-gray-500">
                  Connect with people and develop your network.
                </p>
              </div>

              <div className="rounded-xl border border-[#174C36]/10 bg-white p-5">
                <Wallet size={25} className="text-[#B38B37]" />
                <h3 className="mt-4 font-bold text-[#174C36]">
                  Explore Earnings
                </h3>
                <p className="mt-2 text-xs leading-6 text-gray-500">
                  Learn about product-based commission opportunities.
                </p>
              </div>

            </div>

            <Link
              href="/affiliate-program"
              className="mt-9 inline-flex items-center gap-3 rounded-full bg-[#174C36] px-8 py-4 text-sm font-bold text-white transition hover:bg-[#B38B37]"
            >
              Explore Affiliate Program
              <ArrowRight size={18} />
            </Link>
          </div>

          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1528605248644-14dd04022da1?w=1200"
              alt="People connecting and sharing ideas"
              className="h-[430px] w-full rounded-[30px] object-cover shadow-2xl sm:h-[540px]"
            />

            <div className="absolute -bottom-6 -left-3 rounded-2xl bg-white p-5 shadow-xl sm:-left-8">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0F4ED] text-[#174C36]">
                  <TrendingUp size={25} />
                </div>
                <div>
                  <p className="font-bold text-[#174C36]">
                    Grow at Your Pace
                  </p>
                  <p className="mt-1 text-xs text-gray-500">
                    Learn. Connect. Develop.
                  </p>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* ==================================
          WHY CHOOSE US
      ================================== */}

      <section className="bg-white py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-10 2xl:px-16 3xl:px-20">

          <SectionHeading
            label="The Difference"
            title="Why Choose Start?"
            description="We want to create an experience that brings together product quality, customer care, and meaningful connections."
          />

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 2xl:gap-8">

            {[
              {
                icon: Award,
                title: "Quality First",
                desc: "We focus on providing products that deliver value to our customers.",
              },
              {
                icon: Handshake,
                title: "People Matter",
                desc: "We believe in building genuine relationships and supporting one another.",
              },
              {
                icon: ShieldCheck,
                title: "Trust & Transparency",
                desc: "Clear communication and responsible business practices matter.",
              },
              {
                icon: TrendingUp,
                title: "Growth Mindset",
                desc: "We encourage learning, personal development, and long-term thinking.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="rounded-2xl border border-gray-100 bg-white p-7 transition hover:border-[#D9B65B]/50 hover:shadow-xl"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F4ED] text-[#174C36]">
                  <item.icon size={27} />
                </div>

                <h3 className="mt-6 text-lg font-bold text-[#174C36]">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-500">
                  {item.desc}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ==================================
          TESTIMONIALS
      ================================== */}

      <section className="bg-[#F5F7F0] py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-10 2xl:px-16 3xl:px-20">

          <SectionHeading
            label="Customer Experiences"
            title="Stories From Our Community"
            description="Every connection matters. Discover what people appreciate about being part of our community."
          />

          <div className="grid gap-7 lg:grid-cols-3">

            {testimonials.map((person) => (
              <div
                key={person.name}
                className="rounded-2xl border border-gray-100 bg-white p-8 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
              >
                <Quote size={35} className="text-[#D9B65B]" />

                <div className="mt-5 flex gap-1 text-[#D5A83F]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} size={15} fill="currentColor" />
                  ))}
                </div>

                <p className="mt-5 text-sm leading-8 text-gray-600">
                  "{person.review}"
                </p>

                <div className="mt-8 flex items-center gap-4 border-t border-gray-100 pt-6">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-12 w-12 rounded-full object-cover"
                  />

                  <div>
                    <h3 className="text-sm font-bold text-[#174C36]">
                      {person.name}
                    </h3>
                    <p className="mt-1 text-xs text-gray-500">
                      {person.role}
                    </p>
                  </div>

                  <CheckCircle2
                    size={19}
                    className="ml-auto text-[#174C36]"
                  />
                </div>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ==================================
          OUR TEAM
      ================================== */}

      <section className="bg-white py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-10 2xl:px-16 3xl:px-20">

          <SectionHeading
            label="Meet Our People"
            title="The People Behind Our Vision"
            description="A community is built by people. Meet some of the team members helping shape our journey."
          />

          <div className="grid grid-cols-2 gap-5 lg:grid-cols-4">

            {teamMembers.map((member) => (
              <div key={member.name} className="group">
                <div className="overflow-hidden rounded-2xl bg-[#F2F3EF]">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="h-64 w-full object-cover transition duration-700 group-hover:scale-105 sm:h-80"
                  />
                </div>

                <h3 className="mt-5 text-base font-bold text-[#174C36]">
                  {member.name}
                </h3>

                <p className="mt-2 text-xs text-gray-500">
                  {member.role}
                </p>
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ==================================
          LATEST NEWS
      ================================== */}

      <section className="bg-[#F6F7F3] py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto w-full max-w-[1800px] px-5 sm:px-8 lg:px-10 2xl:px-16 3xl:px-20">

          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[3px] text-[#B38B37]">
                Stay Informed
              </p>
              <h2 className="text-3xl font-extrabold text-[#174C36] sm:text-4xl">
                Latest News & Insights
              </h2>
              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-500">
                Discover helpful articles, business insights, product
                information, and updates from our community.
              </p>
            </div>

            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#174C36] hover:text-[#B38B37]"
            >
              Explore All Articles
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="mt-12 grid gap-7 lg:grid-cols-3">

            {[
              {
                category: "Business",
                title: "Building Meaningful Connections Through Business",
                image:
                  "https://images.unsplash.com/photo-1556761175-b413da4baf72?w=700",
                date: "Business Insights",
              },
              {
                category: "Lifestyle",
                title: "Making Better Choices for Your Everyday Life",
                image:
                  "https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=700",
                date: "Lifestyle",
              },
              {
                category: "Community",
                title: "Why Growing Together Makes a Difference",
                image:
                  "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=700",
                date: "Community Stories",
              },
            ].map((article) => (
              <Link
                href="/blog"
                key={article.title}
                className="group overflow-hidden rounded-2xl bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="h-56 overflow-hidden">
                  <img
                    src={article.image}
                    alt={article.title}
                    className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                  />
                </div>

                <div className="p-6">
                  <p className="text-xs font-bold uppercase tracking-wider text-[#B38B37]">
                    {article.category}
                  </p>

                  <h3 className="mt-4 text-lg font-bold leading-7 text-[#174C36] transition group-hover:text-[#B38B37]">
                    {article.title}
                  </h3>

                  <div className="mt-6 flex items-center justify-between border-t border-gray-100 pt-5">
                    <span className="text-xs text-gray-500">
                      {article.date}
                    </span>
                    <ArrowUpRight
                      size={19}
                      className="text-[#174C36]"
                    />
                  </div>
                </div>
              </Link>
            ))}

          </div>
        </div>
      </section>

      {/* ==================================
          FAQ
      ================================== */}

      <section className="bg-white py-20 sm:py-24 2xl:py-32">
        <div className="mx-auto grid w-full max-w-[1800px] gap-10 px-5 sm:px-8 lg:grid-cols-2 lg:gap-16 lg:px-10 2xl:gap-24 2xl:px-16 3xl:px-20">

          <div>
            <p className="mb-4 text-xs font-bold uppercase tracking-[3px] text-[#B38B37]">
              Need Some Answers?
            </p>

            <h2 className="text-3xl font-extrabold leading-tight text-[#174C36] sm:text-4xl lg:text-5xl">
              Frequently Asked Questions
            </h2>

            <p className="mt-6 text-sm leading-8 text-gray-500">
              We understand that you may have questions before getting
              started. Here are some helpful answers to get you started.
            </p>

            <Link
              href="/contact"
              className="mt-8 inline-flex items-center gap-2 font-bold text-[#174C36] transition hover:text-[#B38B37]"
            >
              Still Have Questions? Contact Us
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="space-y-4">

            {faqs.map((faq, index) => (
              <div
                key={faq.question}
                className={`overflow-hidden rounded-xl border transition ${
                  openFaq === index
                    ? "border-[#174C36]/20 bg-[#F6F7F3]"
                    : "border-gray-100 bg-white"
                }`}
              >
                <button
                  onClick={() =>
                    setOpenFaq(openFaq === index ? -1 : index)
                  }
                  className="flex w-full items-center justify-between gap-4 p-5 text-left"
                >
                  <span className="text-sm font-bold text-[#174C36]">
                    {faq.question}
                  </span>

                  <ChevronDown
                    size={19}
                    className={`shrink-0 text-[#B38B37] transition ${
                      openFaq === index ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {openFaq === index && (
                  <div className="px-5 pb-5">
                    <p className="text-sm leading-7 text-gray-500">
                      {faq.answer}
                    </p>
                  </div>
                )}
              </div>
            ))}

          </div>
        </div>
      </section>

      {/* ==================================
          FINAL CTA
      ================================== */}

      <section className="relative overflow-hidden bg-[#174C36] py-20 sm:py-24 2xl:py-32">

        <div className="absolute -right-32 -top-40 h-96 w-96 rounded-full border-[50px] border-white/5" />
        <div className="absolute -bottom-40 -left-32 h-96 w-96 rounded-full border-[50px] border-white/5" />

        <div className="relative mx-auto w-full max-w-5xl px-5 text-center sm:px-8 lg:px-10 2xl:max-w-6xl 2xl:px-16">

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#D9B65B] text-[#174C36]">
            <Sparkles size={30} />
          </div>

          <p className="mt-7 text-xs font-bold uppercase tracking-[4px] text-[#E8C66A]">
            The Journey Starts Here
          </p>

          <h2 className="mt-5 text-3xl font-extrabold leading-tight text-white sm:text-5xl">
            Ready to Be Part of Something Bigger?
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-sm leading-8 text-white/70 sm:text-base">
            Whether you want to discover quality products or explore
            a new business opportunity, there is a place for you here.
            Let's take the next step together.
          </p>

          <div className="mt-10 flex flex-wrap justify-center gap-4">

            <Link
              href="/register"
              className="inline-flex items-center gap-3 rounded-full bg-[#D9B65B] px-8 py-4 text-sm font-bold text-[#174C36] transition hover:bg-white"
            >
              Join Our Community
              <ArrowRight size={18} />
            </Link>

            <Link
              href="/shop"
              className="inline-flex items-center gap-3 rounded-full border border-white/30 px-8 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#174C36]"
            >
              Start Shopping
              <ShoppingBag size={18} />
            </Link>

          </div>
        </div>
      </section>

      

    </main>
  );
}
