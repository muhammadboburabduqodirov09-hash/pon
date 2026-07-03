"use client";
import Link from "next/link";
import { useState } from "react";
import { useCart } from "../context/CardContext";

export default function ProductCard({
  id,           // ← add this prop so each product has a unique ID
  image,
  badge,
  badgeVariant,
  name,
  monthlyPrice,
  oldPrice,
  price,
  rawPrice,     // ← number without spaces, used for cart total calculation
  href = "#",
}) {
  const { addToCart } = useCart();
  const [wished, setWished] = useState(false);

  const badgeStyle =
    badgeVariant === "new"
      ? "bg-[#1a73e8] text-white"
      : badgeVariant === "sale"
        ? "bg-[#e4051e] text-white"
        : "bg-[#f5a623] text-white";

  return (
    <div className="group bg-white border border-gray-200 rounded-xl overflow-hidden hover:shadow-xl transition-all duration-200 relative flex flex-col">
      <Link
        href={href}
        className="block relative bg-gray-50 flex items-center justify-center"
        style={{ minHeight: 200 }}
      >
        {badge && (
          <span className={`absolute top-3 left-3 text-[11px] font-bold px-2 py-0.5 rounded z-10 ${badgeStyle}`}>
            {badge}
          </span>
        )}

        <button
          onClick={(e) => {
            e.preventDefault();
            setWished((w) => !w);
          }}
          className="absolute top-3 right-3 z-10 w-8 h-8 bg-white rounded-full shadow flex items-center justify-center hover:scale-110 transition-transform"
        >
          <svg
            className={`w-4 h-4 transition-colors ${wished ? "fill-[#e4051e] stroke-[#e4051e]" : "fill-none stroke-gray-400"}`}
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

        {image ? (
          <img src={image} alt={name} className="w-full h-48 object-contain p-4" />
        ) : (
          <div className="w-full h-48 flex flex-col items-center justify-center text-gray-300">
            <svg className="w-16 h-16 mb-2" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
              <rect x="3" y="3" width="18" height="18" rx="2" />
              <circle cx="8.5" cy="8.5" r="1.5" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21" />
            </svg>
            <span className="text-[11px]">Фото товара</span>
          </div>
        )}
      </Link>

      <div className="p-3 flex flex-col flex-1">
        <Link href={href}>
          <p className="text-[13px] text-gray-700 font-medium leading-snug line-clamp-2 mb-3 hover:text-[#e4051e] transition-colors min-h-[36px]">
            {name}
          </p>
        </Link>

        {monthlyPrice && (
          <div className="inline-flex items-center border border-gray-300 rounded-full px-3 py-0.5 mb-2 self-start">
            <span className="text-[12px] text-gray-600">от {monthlyPrice} сум/мес</span>
          </div>
        )}

        <div className="mt-auto flex items-center justify-between gap-2">
          <div className="flex flex-col min-w-0">
            {oldPrice && (
              <p className="text-[12px] text-gray-400 line-through mb-0.5">{oldPrice} сум</p>
            )}
            <p className="text-[18px] font-black text-gray-900 leading-none">
              {price} <span className="text-[13px] font-semibold">сум</span>
            </p>
          </div>

          {/* ✅ addToCart is ONLY called inside onClick, never during render */}
          <button
            onClick={() => addToCart({
              id:           id || name,   // fallback to name if no id passed
              name,
              image,
              rawPrice:     rawPrice || 0,
              oldPrice:     oldPrice || null,
              monthlyPrice: monthlyPrice || null,
              href,
              badge,
            })}
            className="flex-shrink-0 w-11 h-11 flex items-center justify-center bg-[#e4051e] hover:bg-[#c0001a] active:bg-[#a00017] text-white rounded-xl transition-colors"
            title="В корзину"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}