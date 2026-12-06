
"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  Search,
  SlidersHorizontal,
  ShoppingCart,
  Heart,
  Star,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  X,
  Leaf,
  Sparkles,
} from "lucide-react";

import Navbar from "@/app/components/Navbar/Navbar";
import Footer from "@/app/components/Footer/Footer";

// ------------------------------------------------------
// DEMO DATA
// Replace these sample products with real products later.
// ------------------------------------------------------

const categories = [
  "All Products",
  "Health & Wellness",
  "Beauty & Personal Care",
  "Food & Grocery",
  "Home & Lifestyle",
  "Electronics",
];

const products = [
  {
    id: 1,
    name: "Premium Natural Honey",
    category: "Food & Grocery",
    price: 850,
    oldPrice: 1100,
    rating: 4.9,
    reviews: 124,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1587049352851-8d4e89133924?w=800&q=85",
  },
  {
    id: 2,
    name: "Organic Herbal Skincare Set",
    category: "Beauty & Personal Care",
    price: 1250,
    oldPrice: 1500,
    rating: 4.8,
    reviews: 86,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=85",
  },
  {
    id: 3,
    name: "Daily Wellness Supplement",
    category: "Health & Wellness",
    price: 1450,
    oldPrice: null,
    rating: 4.7,
    reviews: 92,
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1550572017-edd951b55104?w=800&q=85",
  },
  {
    id: 4,
    name: "Natural Face Care Cream",
    category: "Beauty & Personal Care",
    price: 690,
    oldPrice: 850,
    rating: 4.9,
    reviews: 153,
    badge: "Limited Offer",
    image:
      "https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=800&q=85",
  },
  {
    id: 5,
    name: "Organic Green Tea",
    category: "Food & Grocery",
    price: 450,
    oldPrice: null,
    rating: 4.6,
    reviews: 67,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=800&q=85",
  },
  {
    id: 6,
    name: "Premium Body Care Kit",
    category: "Beauty & Personal Care",
    price: 1850,
    oldPrice: 2200,
    rating: 4.8,
    reviews: 108,
    badge: "Bestseller",
    image:
      "https://images.unsplash.com/photo-1601049541289-9b1b7bbbfe19?w=800&q=85",
  },
  {
    id: 7,
    name: "Modern Lifestyle Organizer",
    category: "Home & Lifestyle",
    price: 980,
    oldPrice: null,
    rating: 4.5,
    reviews: 42,
    badge: "New",
    image:
      "https://images.unsplash.com/photo-1490312278390-ab64016e0aa9?w=800&q=85",
  },
  {
    id: 8,
    name: "Natural Nutrition Package",
    category: "Health & Wellness",
    price: 1650,
    oldPrice: 1950,
    rating: 4.9,
    reviews: 114,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1547592180-85f173990554?w=800&q=85",
  },
  {
    id: 9,
    name: "Premium Kitchen Essentials",
    category: "Home & Lifestyle",
    price: 1150,
    oldPrice: null,
    rating: 4.7,
    reviews: 58,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800&q=85",
  },
  {
    id: 10,
    name: "Everyday Smart Accessories",
    category: "Electronics",
    price: 2250,
    oldPrice: 2600,
    rating: 4.6,
    reviews: 73,
    badge: "Popular",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800&q=85",
  },
  {
    id: 11,
    name: "Natural Wellness Bundle",
    category: "Health & Wellness",
    price: 1350,
    oldPrice: null,
    rating: 4.8,
    reviews: 81,
    badge: "",
    image:
      "https://images.unsplash.com/photo-1547887538-e3a2f32cb1cc?w=800&q=85",
  },
  {
    id: 12,
    name: "Organic Daily Care Pack",
    category: "Beauty & Personal Care",
    price: 990,
    oldPrice: 1200,
    rating: 4.7,
    reviews: 95,
    badge: "Limited Offer",
    image:
      "https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800&q=85",
  },
];

const formatPrice = (price) =>
  `৳${price.toLocaleString("en-BD")}`;

// ------------------------------------------------------
// SHOP PAGE
// ------------------------------------------------------

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState("All Products");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("featured");
  const [currentPage, setCurrentPage] = useState(1);
  const [wishlist, setWishlist] = useState([]);
  const [cartCount, setCartCount] = useState(0);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

  const productsPerPage = 8;

  // Filter and sort products locally.
  const filteredProducts = useMemo(() => {
    let result = [...products];

    if (activeCategory !== "All Products") {
      result = result.filter(
        (product) => product.category === activeCategory
      );
    }

    if (searchQuery.trim()) {
      result = result.filter((product) =>
        product.name
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
    }

    if (sortBy === "price-low") {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === "price-high") {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    return result;
  }, [activeCategory, searchQuery, sortBy]);

  const totalPages = Math.ceil(
    filteredProducts.length / productsPerPage
  );

  const displayedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  );

  const changeCategory = (category) => {
    setActiveCategory(category);
    setCurrentPage(1);
    setMobileFiltersOpen(false);
  };

  const toggleWishlist = (id) => {
    setWishlist((previous) =>
      previous.includes(id)
        ? previous.filter((item) => item !== id)
        : [...previous, id]
    );
  };

  const addToCart = () => {
    setCartCount((previous) => previous + 1);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#faf9f5] text-[#263c2d]">
        {/* ================================================
            SHOP HERO
        ================================================= */}

        <section className="relative overflow-hidden bg-[#173e2a]">
          <div className="absolute -right-32 -top-40 h-[450px] w-[450px] rounded-full bg-[#d5a84f]/10 blur-3xl" />
          <div className="absolute -bottom-40 -left-20 h-[350px] w-[350px] rounded-full bg-[#b8d4b5]/10 blur-3xl" />

          <div className="relative mx-auto grid max-w-[1800px] items-center gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 md:py-20 lg:px-14 lg:py-24 2xl:px-20 2xl:py-32">
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d5b56a]/30 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e5c77f]">
                <Sparkles size={14} />
                Explore Our Collection
              </div>

              <h1 className="max-w-2xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl 2xl:text-7xl">
                Discover Products That
                <span className="mt-2 block text-[#e4c477]">
                  Make Life Better.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-base leading-8 text-white/70 sm:text-lg">
                Explore quality products selected for your everyday
                needs. Shop smarter, enjoy better value, and discover
                something you will love.
              </p>

              <div className="mt-9 flex flex-wrap items-center gap-4">
                <a
                  href="#products"
                  className="inline-flex items-center gap-3 rounded-full bg-[#d7b45f] px-7 py-4 text-sm font-bold text-[#173e2a] transition hover:bg-[#edce82]"
                >
                  Explore Products
                  <ArrowRight size={18} />
                </a>

                <div className="flex items-center gap-3 text-sm text-white/65">
                  <div className="flex -space-x-2">
                    {["A", "S", "R"].map((letter) => (
                      <div
                        key={letter}
                        className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#173e2a] bg-[#e9ddbd] text-xs font-bold text-[#244b32]"
                      >
                        {letter}
                      </div>
                    ))}
                  </div>
                  <span>Trusted by happy customers</span>
                </div>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-xl">
              <div className="absolute -inset-4 rounded-[2rem] border border-white/10 rotate-3" />

              <div className="relative overflow-hidden rounded-[1.8rem] bg-[#e8e2d2]">
                <Image
                  src="https://images.unsplash.com/photo-1542838132-92c53300491e?w=1200&q=90"
                  alt="Carefully selected quality products"
                  width={1200}
                  height={900}
                  priority
                  unoptimized
                  className="h-[280px] w-full object-cover sm:h-[380px] lg:h-[430px]"
                />

                <div className="absolute bottom-5 left-5 right-5 rounded-2xl border border-white/30 bg-white/90 p-5 shadow-xl backdrop-blur-md sm:bottom-7 sm:left-7 sm:right-7">
                  <div className="flex items-center gap-3">
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#e8efdf] text-[#315b3b]">
                      <Leaf size={22} />
                    </div>
                    <div>
                      <p className="text-sm font-bold text-[#244b32]">
                        Quality You Can Trust
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Discover your next favorite product
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================
            SHOP BENEFITS
        ================================================= */}

        <section className="border-b border-[#e9e6dc] bg-white">
          <div className="mx-auto grid max-w-[1800px] grid-cols-2 gap-5 px-5 py-7 sm:px-8 md:grid-cols-4 lg:px-14 2xl:px-20">
            {[
              ["01", "Quality Products", "Carefully selected items"],
              ["02", "Great Value", "Products worth your money"],
              ["03", "Easy Shopping", "A smooth shopping experience"],
              ["04", "Customer Support", "Here when you need us"],
            ].map(([number, title, description]) => (
              <div key={number} className="flex items-start gap-3">
                <span className="text-sm font-bold text-[#c6a04d]">
                  {number}
                </span>
                <div>
                  <h3 className="text-sm font-bold text-[#294633] sm:text-base">
                    {title}
                  </h3>
                  <p className="mt-1 text-xs text-gray-500 sm:text-sm">
                    {description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ================================================
            PRODUCT COLLECTION
        ================================================= */}

        <section
          id="products"
          className="mx-auto max-w-[1800px] px-5 py-14 sm:px-8 sm:py-16 lg:px-14 lg:py-24 2xl:px-20"
        >
          {/* Section heading */}
          <div className="mb-9 flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
            <div>
              <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-[#b28a3d]">
                Find What You Love
              </p>
              <h2 className="text-3xl font-bold text-[#244b32] sm:text-4xl lg:text-5xl">
                Explore Our Products
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-7 text-gray-500 sm:text-base">
                Browse our collection and discover quality products
                for your lifestyle.
              </p>
            </div>

            <div className="text-sm text-gray-500">
              Showing{" "}
              <span className="font-bold text-[#244b32]">
                {filteredProducts.length}
              </span>{" "}
              products
            </div>
          </div>

          {/* Search and sorting */}
          <div className="mb-7 flex flex-col gap-4 rounded-2xl border border-[#e9e6dc] bg-white p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="relative w-full sm:max-w-md">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(event) => {
                  setSearchQuery(event.target.value);
                  setCurrentPage(1);
                }}
                placeholder="Search products..."
                className="w-full rounded-xl border border-[#e9e6dc] bg-[#faf9f5] py-3.5 pl-12 pr-4 text-sm outline-none transition focus:border-[#54785c] focus:ring-2 focus:ring-[#54785c]/10"
              />
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                onClick={() =>
                  setMobileFiltersOpen(!mobileFiltersOpen)
                }
                className="inline-flex items-center gap-2 rounded-xl border border-[#e9e6dc] px-4 py-3 text-sm font-semibold text-[#31543a] lg:hidden"
              >
                <SlidersHorizontal size={17} />
                Categories
              </button>

              <div className="relative flex-1 sm:flex-none">
                <select
                  value={sortBy}
                  onChange={(event) => setSortBy(event.target.value)}
                  className="w-full appearance-none rounded-xl border border-[#e9e6dc] bg-[#faf9f5] py-3 pl-4 pr-10 text-sm font-medium text-[#31543a] outline-none focus:border-[#54785c] sm:min-w-[190px]"
                >
                  <option value="featured">Sort: Featured</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Top Rated</option>
                </select>
                <ChevronDown
                  size={16}
                  className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-gray-500"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-8 lg:grid-cols-[240px_minmax(0,1fr)] xl:grid-cols-[270px_minmax(0,1fr)] 2xl:gap-10">
            {/* Desktop sidebar */}
            <aside className="hidden lg:block">
              <div className="sticky top-6 rounded-2xl border border-[#e9e6dc] bg-white p-6">
                <div className="mb-5 flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#244b32]">
                    Categories
                  </h3>
                  <SlidersHorizontal
                    size={18}
                    className="text-[#b28a3d]"
                  />
                </div>

                <div className="space-y-2">
                  {categories.map((category) => {
                    const count =
                      category === "All Products"
                        ? products.length
                        : products.filter(
                            (product) => product.category === category
                          ).length;

                    return (
                      <button
                        key={category}
                        onClick={() => changeCategory(category)}
                        className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-left text-sm transition ${
                          activeCategory === category
                            ? "bg-[#244b32] font-semibold text-white"
                            : "text-gray-600 hover:bg-[#f1f4ed] hover:text-[#244b32]"
                        }`}
                      >
                        <span>{category}</span>
                        <span
                          className={`text-xs ${
                            activeCategory === category
                              ? "text-white/70"
                              : "text-gray-400"
                          }`}
                        >
                          {count}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="my-7 border-t border-[#ece9df]" />

                <div>
                  <h4 className="mb-3 text-sm font-bold text-[#244b32]">
                    Shopping Benefits
                  </h4>
                  <div className="space-y-3 text-sm text-gray-500">
                    <p className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#c9a34e]" />
                      Quality-focused collection
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#c9a34e]" />
                      Easy product discovery
                    </p>
                    <p className="flex items-center gap-2">
                      <span className="h-2 w-2 rounded-full bg-[#c9a34e]" />
                      Friendly customer support
                    </p>
                  </div>
                </div>
              </div>
            </aside>

            {/* Mobile category panel */}
            {mobileFiltersOpen && (
              <div className="rounded-2xl border border-[#e9e6dc] bg-white p-5 lg:hidden">
                <div className="mb-4 flex items-center justify-between">
                  <h3 className="font-bold text-[#244b32]">
                    Browse Categories
                  </h3>
                  <button
                    onClick={() => setMobileFiltersOpen(false)}
                    aria-label="Close categories"
                  >
                    <X size={20} />
                  </button>
                </div>

                <div className="flex flex-wrap gap-2">
                  {categories.map((category) => (
                    <button
                      key={category}
                      onClick={() => changeCategory(category)}
                      className={`rounded-full px-4 py-2.5 text-xs font-semibold transition ${
                        activeCategory === category
                          ? "bg-[#244b32] text-white"
                          : "bg-[#f2f3ec] text-[#31543a]"
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Product grid */}
            <div>
              {displayedProducts.length > 0 ? (
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4 2xl:gap-6">
                  {displayedProducts.map((product) => (
                    <article
                      key={product.id}
                      className="group overflow-hidden rounded-2xl border border-[#eae7de] bg-white transition duration-300 hover:-translate-y-1 hover:shadow-xl hover:shadow-[#244b32]/10"
                    >
                      {/* Product image */}
                      <div className="relative overflow-hidden bg-[#f0eee7]">
                        <Link href={`/shop/${product.id}`}>
                          <Image
                            src={product.image}
                            alt={product.name}
                            width={800}
                            height={800}
                            unoptimized
                            className="h-56 w-full object-cover transition duration-500 group-hover:scale-105 sm:h-60 2xl:h-72"
                          />
                        </Link>

                        {product.badge && (
                          <span className="absolute left-4 top-4 rounded-full bg-[#244b32] px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-white">
                            {product.badge}
                          </span>
                        )}

                        {product.oldPrice && (
                          <span className="absolute bottom-4 left-4 rounded-lg bg-[#d6b45e] px-3 py-1.5 text-xs font-bold text-[#244b32]">
                            {Math.round(
                              ((product.oldPrice - product.price) /
                                product.oldPrice) *
                                100
                            )}
                            % OFF
                          </span>
                        )}

                        <button
                          onClick={() => toggleWishlist(product.id)}
                          aria-label="Toggle wishlist"
                          className={`absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full shadow-md transition ${
                            wishlist.includes(product.id)
                              ? "bg-red-50 text-red-500"
                              : "bg-white/95 text-gray-500 hover:text-red-500"
                          }`}
                        >
                          <Heart
                            size={18}
                            fill={
                              wishlist.includes(product.id)
                                ? "currentColor"
                                : "none"
                            }
                          />
                        </button>
                      </div>

                      {/* Product information */}
                      <div className="p-4 sm:p-5">
                        <p className="mb-2 text-[10px] font-bold uppercase tracking-[0.13em] text-[#b18c48]">
                          {product.category}
                        </p>

                        <Link href={`/shop/${product.id}`}>
                          <h3 className="line-clamp-2 min-h-[48px] text-base font-bold leading-6 text-[#294633] transition hover:text-[#b18c48]">
                            {product.name}
                          </h3>
                        </Link>

                        <div className="mt-3 flex items-center gap-1.5">
                          <Star
                            size={14}
                            fill="#D5AA4D"
                            className="text-[#D5AA4D]"
                          />
                          <span className="text-xs font-bold text-[#344c38]">
                            {product.rating}
                          </span>
                          <span className="text-xs text-gray-400">
                            ({product.reviews} reviews)
                          </span>
                        </div>

                        <div className="mt-4 flex items-center justify-between gap-2">
                          <div>
                            <p className="text-lg font-bold text-[#244b32]">
                              {formatPrice(product.price)}
                            </p>
                            {product.oldPrice && (
                              <p className="text-xs text-gray-400 line-through">
                                {formatPrice(product.oldPrice)}
                              </p>
                            )}
                          </div>

                          <button
                            onClick={addToCart}
                            className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#244b32] text-white transition hover:bg-[#d2ae5c] hover:text-[#244b32]"
                            aria-label={`Add ${product.name} to cart`}
                            title="Add to cart"
                          >
                            <ShoppingCart size={18} />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-[#dcd9ce] bg-white px-6 py-20 text-center">
                  <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#eef1e9] text-[#315b3b]">
                    <Search size={25} />
                  </div>
                  <h3 className="mt-5 text-xl font-bold text-[#244b32]">
                    No products found
                  </h3>
                  <p className="mt-2 text-sm text-gray-500">
                    Try a different search or choose another category.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery("");
                      changeCategory("All Products");
                    }}
                    className="mt-6 rounded-full bg-[#244b32] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#315b3b]"
                  >
                    Clear Filters
                  </button>
                </div>
              )}

              {/* Pagination */}
              {totalPages > 1 && (
                <div className="mt-10 flex items-center justify-center gap-2">
                  <button
                    onClick={() =>
                      setCurrentPage((page) => Math.max(1, page - 1))
                    }
                    disabled={currentPage === 1}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e2d8] bg-white text-[#31543a] transition hover:bg-[#edf1e9] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Previous page"
                  >
                    <ChevronLeft size={18} />
                  </button>

                  {Array.from(
                    { length: totalPages },
                    (_, index) => index + 1
                  ).map((page) => (
                    <button
                      key={page}
                      onClick={() => setCurrentPage(page)}
                      className={`h-10 min-w-10 rounded-xl px-3 text-sm font-bold transition ${
                        currentPage === page
                          ? "bg-[#244b32] text-white"
                          : "border border-[#e5e2d8] bg-white text-[#31543a] hover:bg-[#edf1e9]"
                      }`}
                    >
                      {page}
                    </button>
                  ))}

                  <button
                    onClick={() =>
                      setCurrentPage((page) =>
                        Math.min(totalPages, page + 1)
                      )
                    }
                    disabled={currentPage === totalPages}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#e5e2d8] bg-white text-[#31543a] transition hover:bg-[#edf1e9] disabled:cursor-not-allowed disabled:opacity-40"
                    aria-label="Next page"
                  >
                    <ChevronRight size={18} />
                  </button>
                </div>
              )}
            </div>
          </div>
        </section>

        {/* ================================================
            PROMOTIONAL BANNER
        ================================================= */}

        <section className="px-5 pb-16 sm:px-8 lg:px-14 lg:pb-24 2xl:px-20">
          <div className="relative mx-auto max-w-[1800px] overflow-hidden rounded-[2rem] bg-[#e9e5d7]">
            <div className="absolute -right-20 -top-28 h-72 w-72 rounded-full bg-[#c6a04d]/20 blur-2xl" />

            <div className="relative grid items-center gap-8 px-7 py-12 sm:px-12 md:grid-cols-[1fr_auto] md:py-16 lg:px-20">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#a17b37]">
                  More Than Just Shopping
                </span>
                <h2 className="mt-4 max-w-2xl text-3xl font-bold leading-tight text-[#244b32] sm:text-4xl lg:text-5xl">
                  Shop Products.
                  <span className="block text-[#a17b37]">
                    Discover Opportunities.
                  </span>
                </h2>
                <p className="mt-4 max-w-xl text-sm leading-7 text-[#667267] sm:text-base">
                  Love what you shop? Explore our affiliate program
                  and discover another way to grow with our community.
                </p>
              </div>

              <Link
                href="/affiliate-program"
                className="inline-flex w-fit items-center gap-3 rounded-full bg-[#244b32] px-7 py-4 text-sm font-bold text-white transition hover:bg-[#356143]"
              >
                Explore Opportunity
                <ArrowRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* ================================================
            CART DEMO NOTICE
        ================================================= */}

        <div className="fixed bottom-5 right-5 z-40">
          <div className="flex items-center gap-3 rounded-full border border-[#dfe6dc] bg-white px-5 py-3 shadow-xl">
            <div className="relative flex h-10 w-10 items-center justify-center rounded-full bg-[#244b32] text-white">
              <ShoppingCart size={18} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-[#d7b45f] text-[10px] font-bold text-[#244b32]">
                  {cartCount}
                </span>
              )}
            </div>
            <div>
              <p className="text-xs font-bold text-[#244b32]">
                Your Cart
              </p>
              <p className="text-[11px] text-gray-500">
                {cartCount} items added
              </p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
