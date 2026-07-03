"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useParams } from "next/navigation";
import Header from "@/app/components/Header";
import { mockProductsDb } from "@/app/data/products";
import { useCart } from "@/app/context/CardContext";
// ── INLINE COMPONENTS ────────────────────────────────────────────────────────
function PaymentIcons() {
  const icons = ["click", "payme", "octobank"];
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {icons.map((name) => (
        <div
          key={name}
          className="h-7 px-3 bg-gray-100 rounded-lg flex items-center justify-center"
        >
          <span className="text-[11px] font-bold text-gray-600 capitalize">
            {name}
          </span>
        </div>
      ))}
    </div>
  );
}

function ImgPlaceholder({ small }) {
  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center text-gray-300 bg-gray-50 ${small ? "rounded-lg" : "rounded-xl"}`}
    >
      <svg
        className={small ? "w-6 h-6" : "w-16 h-16 mb-2"}
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        viewBox="0 0 24 24"
      >
        <rect x="3" y="3" width="18" height="18" rx="2" />
        <circle cx="8.5" cy="8.5" r="1.5" />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M21 15l-5-5L5 21"
        />
      </svg>
      {!small && <span className="text-[11px]">Фото товара</span>}
    </div>
  );
}

const TABS = ["Описание", "Характеристики", "Отзывы"];

// ── MAIN DYNAMIC PRODUCT PAGE ───────────────────────────────────────────────
export default function ProductPage() {
  const { id } = useParams(); // Retrieves the product id from the URL query strings
  const { addToCart } = useCart();      // ← add this
const [added, setAdded] = useState(false); 
  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);

  const [mainImg, setMainImg] = useState(0);
  const [wished, setWished] = useState(false);
  const [activeTab, setActiveTab] = useState(0);
  const [imgErrors, setImgErrors] = useState({});

  // Simulate Fetching Product Data by ID
  useEffect(() => {
    if (!id) return;

    // Search the mock database using the URL parameter [id]
    const foundProduct = mockProductsDb[id];

    if (foundProduct) {
      setProduct({ id, ...foundProduct });
    } else {
      setProduct(null); // Will trigger "Product not found"
    }
    setLoading(false);
  }, [id]);

  function handleImgError(i) {
    setImgErrors((prev) => ({ ...prev, [i]: true }));
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center text-gray-500">
        Загрузка товара...
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center text-red-500">
        Товар не найден.
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-white font-sans text-[#222]">
      <Header />

      {/* ── BREADCRUMB ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-4 flex items-center gap-1.5 flex-wrap">
        {product.breadcrumbs.map((b, i) => (
          <div key={i} className="flex items-center gap-1.5">
            {i < product.breadcrumbs.length - 1 ? (
              <>
                <Link
                  href={b.href}
                  className="text-[12px] text-gray-500 hover:text-gray-800 transition-colors"
                >
                  {b.label}
                </Link>
                <svg
                  className="w-3 h-3 text-gray-300 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </>
            ) : (
              <span className="text-[12px] text-[#e4051e] font-medium">
                {b.label}
              </span>
            )}
          </div>
        ))}
      </div>

      {/* ── MAIN PRODUCT SECTION ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-6">
        <div className="flex gap-6 items-start">
          {/* ── LEFT: IMAGE GALLERY ── */}
          <div className="flex gap-3 shrink-0">
            <div className="flex flex-col gap-2 w-[56px]">
              {product.images.map((src, i) => (
                <button
                  key={i}
                  onClick={() => setMainImg(i)}
                  className={`w-14 h-14 rounded-lg border-2 overflow-hidden flex items-center justify-center transition-all shrink-0 ${
                    mainImg === i
                      ? "border-[#e4051e]"
                      : "border-gray-200 hover:border-gray-400"
                  }`}
                >
                  {imgErrors[i] ? (
                    <ImgPlaceholder small />
                  ) : (
                    <img
                      src={src}
                      alt={`фото ${i + 1}`}
                      onError={() => handleImgError(i)}
                      className="w-full h-full object-contain p-1"
                    />
                  )}
                </button>
              ))}
            </div>

            <div className="relative w-[340px] h-[380px] border border-gray-200 rounded-2xl overflow-hidden bg-gray-50 flex items-center justify-center">
              {product.badge && (
                <span className="absolute top-3 left-3 z-10 bg-[#1a73e8] text-white text-[11px] font-bold px-2.5 py-1 rounded-lg">
                  {product.badge}
                </span>
              )}
              {imgErrors[mainImg] ? (
                <ImgPlaceholder />
              ) : (
                <img
                  src={product.images[mainImg]}
                  alt={product.name}
                  onError={() => handleImgError(mainImg)}
                  className="w-full h-full object-contain p-6"
                />
              )}
            </div>
          </div>

          {/* ── CENTER: PRODUCT INFO ── */}
          <div className="flex-1 min-w-0">
            <h1 className="text-[22px] font-black text-[#222] leading-snug mb-5">
              {product.name}
            </h1>

            <div className="mb-4">
              <p className="text-[14px] font-semibold text-[#222] mb-3">
                Коротко о товаре
              </p>
              <table className="w-full text-[13px]">
                <tbody>
                  {product.specs.map((s, i) => (
                    <tr
                      key={i}
                      className="border-b border-gray-100 last:border-0"
                    >
                      <td className="py-2 pr-4 text-gray-400 whitespace-nowrap w-[45%]">
                        {s.label}:
                      </td>
                      <td className="py-2 text-[#222] font-medium">
                        {s.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <button
                onClick={() => setActiveTab(1)}
                className="mt-3 text-[13px] text-[#e4051e] font-semibold hover:underline flex items-center gap-1"
              >
                Все характеристики
                <svg
                  className="w-3.5 h-3.5"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* ── RIGHT: PRICE & ACTIONS ── */}
          <div className="w-[280px] shrink-0">
            <p className="text-[28px] font-black text-[#222] mb-1">
              {product.price} сум
            </p>
            <p className="text-[12px] text-gray-400 mb-4">
              Код: {product.code}
            </p>

            <div className="border border-gray-200 rounded-xl p-3 mb-3 flex items-center justify-between cursor-pointer hover:border-gray-300 transition-colors">
              <div>
                <p className="text-[11px] text-gray-400 mb-0.5">В рассрочку</p>
                <p className="text-[14px] font-bold text-[#222]">
                  от {product.monthlyPrice}{" "}
                  <span className="text-[12px] font-normal">
                    × {product.months} мес.
                  </span>
                </p>
              </div>
              <svg
                className="w-4 h-4 text-gray-400"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M9 5l7 7-7 7"
                />
              </svg>
            </div>

            <div className="flex items-center gap-2 mb-4">
              <span className="text-[12px] text-gray-500">
                Товар в {product.inCarts} корзинах сейчас
              </span>
            </div>

            <div className="flex gap-2 mb-3">
              <button className="flex-1 py-3 border border-gray-200 rounded-xl text-[13px] font-semibold text-gray-700 hover:border-gray-400 transition-colors">
                Оформить в рассрочку
              </button>
              <button
                onClick={() => setWished((w) => !w)}
                className={`w-11 h-11 rounded-xl border flex items-center justify-center transition-colors ${wished ? "border-[#e4051e] bg-[#fff0f0]" : "border-gray-200 hover:border-gray-400"}`}
              >
                <svg
                  className={`w-5 h-5 ${wished ? "fill-[#e4051e] stroke-[#e4051e]" : "fill-none stroke-gray-400"}`}
                  viewBox="0 0 24 24"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
                  />
                </svg>
              </button>
            </div>

            <button className="w-full py-3.5 bg-[#e4051e] hover:bg-[#c0001a] text-white font-bold text-[15px] rounded-xl transition-colors mb-5">
              В корзину
            </button>

            <div className="border border-gray-100 rounded-xl p-3 mb-3">
              <p className="text-[12px] font-semibold text-[#222] mb-2">
                Удобная и безопасная оплата
              </p>
              <PaymentIcons />
            </div>
          </div>
        </div>
      </div>

      {/* ── TABS SECTION ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-10 mb-16">
        <div className="border-b border-gray-200 flex gap-6 mb-8">
          {TABS.map((tab, i) => (
            <button
              key={tab}
              onClick={() => setActiveTab(i)}
              className={`pb-3 text-[15px] font-semibold transition-colors border-b-2 -mb-px ${
                activeTab === i
                  ? "border-[#e4051e] text-[#e4051e]"
                  : "border-transparent text-gray-500 hover:text-gray-800"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {activeTab === 0 && (
          <div className="max-w-3xl">
            <h2 className="text-[20px] font-black text-[#222] mb-4">
              Описание
            </h2>
            <div
              className="text-[14px] text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: product.description }}
            />
          </div>
        )}

        {activeTab === 1 && (
          <div className="max-w-2xl">
            <h2 className="text-[20px] font-black text-[#222] mb-4">
              Характеристики
            </h2>
            <table className="w-full text-[14px]">
              <tbody>
                {product.characteristics.map((c, i) => (
                  <tr
                    key={i}
                    className={`border-b border-gray-100 ${i % 2 === 0 ? "bg-gray-50" : "bg-white"}`}
                  >
                    <td className="py-3 px-4 text-gray-400 w-[45%]">
                      {c.label}
                    </td>
                    <td className="py-3 px-4 text-[#222] font-medium">
                      {c.value}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === 2 && (
          <div className="max-w-2xl">
            <h2 className="text-[20px] font-black text-[#222] mb-4">Отзывы</h2>
            <div className="border border-gray-200 rounded-2xl p-8 text-center text-gray-400">
              <p className="text-[14px]">Отзывов пока нет. Будьте первым!</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
