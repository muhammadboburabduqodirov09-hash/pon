"use client";
import { useState, useEffect, useCallback } from "react";
import Link from "next/link";

// ─── BANNER SLIDES ────────────────────────────────────────────────────────────
// Add / remove slides here. Drop your <img> into the matching block below.
const SLIDES = [
  { id: 0, alt: "Баннер 1", href: "/" },
  { id: 1, alt: "Баннер 2", href: "/" },
  { id: 2, alt: "Баннер 3", href: "/" },
];

// ─── ТОВАРЫ ДНЯ PRODUCTS ──────────────────────────────────────────────────────
// Add your daily-deal products here.
const DAY_PRODUCTS = [
  {
    id: 0,
    name: "Пылесос Artel VCB 0316 Black",
    href: "/product/artel-vcb-0316",
    // image: "/artel.webp",   ← uncomment and set your image path
    badges: [
      { label: "-24%", color: "bg-[#f5a623]" },
      { label: "Скидка", color: "bg-[#e4051e]" },
    ],
    monthlyPrice: "86 571",
    oldPrice: "1 079 000",
    price: "818 000",
    image: "/artel.webp"
  },
  {
    id: 1,
    name: "Samsung Galaxy A55 256GB",
    href: "/product/samsung-galaxy-a55",
    // image: "/samsung-a55.webp",
    badges: [
      { label: "-10%", color: "bg-[#f5a623]" },
      { label: "Скидка", color: "bg-[#e4051e]" },
    ],
    monthlyPrice: "390 000",
    oldPrice: "4 799 990",
    price: "4 299 990",
    image:"/samsa.webp"
  },
  {
    id: 2,
    name: 'MacBook Air 13" M3 8GB 256GB',
    href: "/product/macbook-air-m3",
    // image: "/macbook-air-m3.webp",
    badges: [
      { label: "New 2026", color: "bg-[#1a73e8]" },
    ],
    monthlyPrice: "1 400 000",
    oldPrice: "16 500 000",
    price: "14 999 990",
    image:"/mac.avif"
  },
  {
    id: 3,
    name: "Dyson V15 Detect Absolute",
    href: "/product/dyson-v15",
    image: "/dyson-v15.png",
    badges: [
      { label: "New 2026", color: "bg-[#1a73e8]" },
    ],
    monthlyPrice: "520 000",
    price: "5 799 000",
  },
];

// Countdown target — set to end-of-day or a real promo deadline
function getEndOfDay() {
  const d = new Date();
  d.setHours(23, 59, 59, 0);
  return d;
}

function useCountdown(target) {
  const calc = () => {
    const diff = Math.max(0, target - Date.now());
    return {
      h: String(Math.floor(diff / 3600000)).padStart(2, "0"),
      m: String(Math.floor((diff % 3600000) / 60000)).padStart(2, "0"),
      s: String(Math.floor((diff % 60000) / 1000)).padStart(2, "0"),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const t = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(t);
  }, [target]);
  return time;
}

const AUTO_PLAY_INTERVAL = 2500;

export default function HeroSection() {
  // ── banner state ──
  const [bannerIdx, setBannerIdx] = useState(0);
  const [bannerPaused, setBannerPaused] = useState(false);

  const bannerPrev = useCallback(() =>
    setBannerIdx((c) => (c - 1 + SLIDES.length) % SLIDES.length), []);
  const bannerNext = useCallback(() =>
    setBannerIdx((c) => (c + 1) % SLIDES.length), []);

  useEffect(() => {
    if (bannerPaused) return;
    const t = setInterval(bannerNext, AUTO_PLAY_INTERVAL);
    return () => clearInterval(t);
  }, [bannerPaused, bannerNext]);

  // ── товары дня state ──
  const [productIdx, setProductIdx] = useState(0);

  const productPrev = () =>
    setProductIdx((c) => (c - 1 + DAY_PRODUCTS.length) % DAY_PRODUCTS.length);
  const productNext = () =>
    setProductIdx((c) => (c + 1) % DAY_PRODUCTS.length);

  const product = DAY_PRODUCTS[productIdx];

  // ── countdown ──
  const endOfDay = useState(() => getEndOfDay().getTime())[0];
  const { h, m, s } = useCountdown(endOfDay);
const [mounted, setMounted] = useState(false);

useEffect(() => {
  setMounted(true);
}, []);
  return (
    <div className="max-w-[1320px] mx-auto px-5 mt-4">
      <div className="flex gap-4">

        {/* ── MAIN BANNER SLIDER ── */}
        <div
          className="flex-1 relative rounded-2xl overflow-hidden bg-gray-200 min-h-[300px]"
          onMouseEnter={() => setBannerPaused(true)}
          onMouseLeave={() => setBannerPaused(false)}
        >
          <div className="relative w-full h-full min-h-[300px]">
            {SLIDES.map((slide, i) => (
              <Link
                key={slide.id}
                href={slide.href}
                className={`absolute inset-0 w-full h-full transition-opacity duration-500 ${
                  i === bannerIdx ? "opacity-100 z-10" : "opacity-0 z-0 pointer-events-none"
                }`}
              >
                {i === 0 && (
                  <div className="w-full h-full bg-gradient-to-r from-[#cc0000] to-[#e8001c] flex items-center justify-center text-white/30 text-[13px] font-semibold select-none">
                    <img src="/baner.webp" alt={slide.alt} className="w-full h-full object-cover" />
                    </div>
                )}
                {i === 1 && (
                  <div className="w-full h-full bg-gradient-to-r from-[#0b2b5e] to-[#1a4fa0] flex items-center justify-center text-white/30 text-[13px] font-semibold select-none">
                    <img src="/secondslide.webp" alt={slide.alt} className="w-full h-full object-cover" />
                    </div>
                )}
                {i === 2 && (
                  <div className="w-full h-full bg-gradient-to-r from-[#1a1a2e] to-[#333366] flex items-center justify-center text-white/30 text-[13px] font-semibold select-none">
                    <img src="/thirdslide.webp" alt={slide.alt} className="w-full h-full object-cover" />
                    
                  </div>
                )}
              </Link>
            ))}
          </div>

          <button
            onClick={(e) => { e.preventDefault(); bannerPrev(); }}
            className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-all hover:scale-110"
            aria-label="Предыдущий слайд"
          >
            <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <button
            onClick={(e) => { e.preventDefault(); bannerNext(); }}
            className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-all hover:scale-110"
            aria-label="Следующий слайд"
          >
            <svg className="w-5 h-5 text-gray-800" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex gap-1.5">
            {SLIDES.map((_, i) => (
              <button
                key={i}
                onClick={() => setBannerIdx(i)}
                className={`h-2 rounded-full transition-all bg-white ${i === bannerIdx ? "w-6 opacity-100" : "w-2 opacity-50 hover:opacity-75"}`}
                aria-label={`Слайд ${i + 1}`}
              />
            ))}
          </div>
        </div>

        {/* ── ТОВАРЫ ДНЯ PANEL ── */}
        <div className="hidden xl:flex flex-col w-[300px] shrink-0 bg-white border border-gray-200 rounded-2xl overflow-hidden">

          {/* Header + live countdown */}
         <div
  suppressHydrationWarning
  className="flex items-center gap-0.5 font-mono text-[13px] font-bold text-gray-700"
>
  {mounted ? (
    <>
      <span className="bg-gray-100 rounded px-1 py-0.5">{h}</span>
      <span className="text-gray-400">:</span>
      <span className="bg-gray-100 rounded px-1 py-0.5">{m}</span>
      <span className="text-gray-400">:</span>
      <span className="bg-gray-100 rounded px-1 py-0.5">{s}</span>
    </>
  ) : (
    <>
      <span className="bg-gray-100 rounded px-1 py-0.5">00</span>
      <span className="text-gray-400">:</span>
      <span className="bg-gray-100 rounded px-1 py-0.5">00</span>
      <span className="text-gray-400">:</span>
      <span className="bg-gray-100 rounded px-1 py-0.5">00</span>
    </>
  )}
</div>

          {/* Product slide area */}
          <div className="flex-1 flex flex-col p-4 overflow-hidden">

            {/* Badges */}
            <div className="flex items-center gap-2 mb-3">
              {product.badges.map((b, i) => (
                <span key={i} className={`${b.color} text-white text-[11px] font-bold px-2 py-0.5 rounded`}>
                  {b.label}
                </span>
              ))}
            </div>

            {/* Product image */}
            <div className="flex items-center justify-center bg-gray-50 rounded-xl mb-3 h-[150px]">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-full object-contain p-4"
                />
              ) : (
                /* placeholder shown until you set product.image */
                <div className="flex flex-col items-center justify-center text-gray-300 w-full h-full">
                  <img src={product.image} alt={product.name} className="w-full h-full object-contain p-4" />
                  <svg className="w-12 h-12 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21" />
                  </svg>
                  <span className="text-[11px]">Фото товара</span>
                </div>
              )}
            </div>

            {/* Name */}
            <Link
              href={product.href}
              className="text-[13px] font-semibold text-gray-800 hover:text-[#e4051e] transition-colors mb-2 line-clamp-2 leading-snug"
            >
              {product.name}
            </Link>

            {/* Monthly price */}
            <div className="inline-flex items-center border border-gray-300 rounded-full px-3 py-0.5 mb-2 self-start">
              <span className="text-[12px] text-gray-600">{product.monthlyPrice} сум/ мес.</span>
            </div>

            {/* Old price */}
            {product.oldPrice && (
              <p className="text-[12px] text-gray-400 line-through">{product.oldPrice} сум</p>
            )}

            {/* Price + cart */}
            <div className="flex items-center justify-between mt-1">
              <p className="text-[18px] font-black text-gray-900">{product.price} сум</p>
              <button className="w-10 h-10 bg-[#e4051e] hover:bg-[#c0001a] rounded-xl flex items-center justify-center transition-colors">
                <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </button>
            </div>
          </div>

          {/* Prev / dots / next */}
          <div className="flex items-center justify-between px-4 pb-3">
            <button
              onClick={productPrev}
              className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center hover:border-[#e4051e] transition-colors"
              aria-label="Предыдущий товар"
            >
              <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>

            <div className="flex gap-1.5">
              {DAY_PRODUCTS.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setProductIdx(i)}
                  className={`rounded-full transition-all ${i === productIdx ? "w-4 h-2 bg-[#e4051e]" : "w-2 h-2 bg-gray-200 hover:bg-gray-300"}`}
                  aria-label={`Товар ${i + 1}`}
                />
              ))}
            </div>

            <button
              onClick={productNext}
              className="w-6 h-6 border border-gray-300 rounded-full flex items-center justify-center hover:border-[#e4051e] transition-colors"
              aria-label="Следующий товар"
            >
              <svg className="w-3 h-3 text-gray-500" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}