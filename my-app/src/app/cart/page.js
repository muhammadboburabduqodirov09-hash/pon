"use client";
import Link from "next/link";
import { useCart } from "../context/CardContext";
import Header from "../components/Header";
import Footer from "../components/Footer";

// Format number as "1 234 567"
function fmt(n) {
  return Math.round(n).toLocaleString("ru-RU");
}

export default function CartPage() {
  const { items, removeFromCart, updateQty, clearCart, totalPrice } = useCart();

  const delivery = 0; // free delivery
  const total = totalPrice + delivery;

  // ── EMPTY STATE ──────────────────────────────────────────────────────────────
  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-[#f5f5f5] font-sans">
        <Header />
        <div
          className="flex flex-col items-center justify-center"
          style={{ minHeight: "60vh" }}
        >
          <div className="w-16 h-16 bg-[#fff0f0] rounded-full flex items-center justify-center mb-5">
            <svg
              className="w-8 h-8 text-[#e4051e]"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M20 7H4a1 1 0 00-1 1v10a1 1 0 001 1h16a1 1 0 001-1V8a1 1 0 00-1-1z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 7V5a2 2 0 00-2-2h-4a2 2 0 00-2 2v2"
              />
              <line
                x1="12"
                y1="12"
                x2="12"
                y2="12"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.5 11.5l5 5m0-5l-5 5"
              />
            </svg>
          </div>
          <h2 className="text-[20px] font-black text-[#222] mb-2">
            Ваша корзина пуста
          </h2>
          <p className="text-[14px] text-gray-500 text-center max-w-[300px] leading-relaxed mb-6">
            Начните покупки на главной странице или перейдите в нужную
            категорию, чтобы добавить товары.
          </p>
          <Link
            href="/"
            className="bg-[#e4051e] hover:bg-[#c0001a] text-white font-bold text-[15px] px-16 py-4 rounded-2xl transition-colors"
          >
            Перейти
          </Link>
        </div>
      </div>
    );
  }

  // ── CART WITH ITEMS ──────────────────────────────────────────────────────────
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans text-[#222]">
      <Header />

      {/* Breadcrumb */}
      <div className="max-w-[1320px] mx-auto px-5 mt-4 flex items-center gap-2">
        <Link
          href="/"
          className="text-[13px] text-gray-500 bg-gray-100 px-3 py-1 rounded-lg hover:text-gray-700 transition-colors"
        >
          Главная страница
        </Link>
        <svg
          className="w-3 h-3 text-gray-400"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
        </svg>
        <p className="text-[13px] text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">
          Корзина
        </p>
      </div>

      <div className="max-w-[1320px] mx-auto px-5 mt-6 mb-16">
        <div className="flex items-center justify-between mb-6">
          <h1 className="text-[26px] font-black text-[#222]">
            Корзина{" "}
            <span className="text-gray-400 text-[18px] font-normal">
              ({items.length}{" "}
              {items.length === 1
                ? "товар"
                : items.length < 5
                  ? "товара"
                  : "товаров"}
              )
            </span>
          </h1>
          <button
            onClick={clearCart}
            className="text-[13px] text-gray-400 hover:text-[#e4051e] transition-colors flex items-center gap-1"
          >
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
              />
            </svg>
            Очистить корзину
          </button>
        </div>

        <div className="flex gap-6 items-start">
          {/* ── ITEMS LIST ── */}
          <div className="flex-1 flex flex-col gap-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 hover:shadow-sm transition-shadow"
              >
                {/* Image */}
                <Link
                  href={item.href || "#"}
                  className="shrink-0 w-[100px] h-[100px] bg-gray-50 rounded-xl flex items-center justify-center overflow-hidden"
                >
                  {item.image ? (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-full object-contain p-2"
                    />
                  ) : (
                    <svg
                      className="w-10 h-10 text-gray-300"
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
                  )}
                </Link>

                {/* Name */}
                <div className="flex-1 min-w-0">
                  <Link href={item.href || "#"}>
                    <p className="text-[14px] font-semibold text-[#222] leading-snug line-clamp-2 hover:text-[#e4051e] transition-colors mb-1">
                      {item.name}
                    </p>
                  </Link>
                  {item.badge && (
                    <span className="inline-block text-[10px] font-bold bg-[#1a73e8] text-white px-2 py-0.5 rounded">
                      {item.badge}
                    </span>
                  )}
                </div>

                {/* Qty controls */}
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    onClick={() => updateQty(item.id, item.qty - 1)}
                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:border-[#e4051e] hover:text-[#e4051e] transition-colors text-gray-600 font-bold text-lg"
                  >
                    −
                  </button>
                  <span className="w-8 text-center text-[15px] font-bold text-[#222]">
                    {item.qty}
                  </span>
                  <button
                    onClick={() => updateQty(item.id, item.qty + 1)}
                    className="w-8 h-8 rounded-lg border border-gray-200 flex items-center justify-center hover:border-[#e4051e] hover:text-[#e4051e] transition-colors text-gray-600 font-bold text-lg"
                  >
                    +
                  </button>
                </div>

                {/* Price */}
                <div className="text-right shrink-0 w-[140px]">
                  {item.oldPrice && (
                    <p className="text-[12px] text-gray-400 line-through">
                      {fmt(item.oldPrice * item.qty)} сум
                    </p>
                  )}
                  <p className="text-[16px] font-black text-[#222]">
                    {fmt(item.rawPrice * item.qty)} сум
                  </p>
                  {item.monthlyPrice && (
                    <p className="text-[11px] text-gray-400">
                      от {fmt(item.monthlyPrice)} сум/мес
                    </p>
                  )}
                </div>

                {/* Remove */}
                <button
                  onClick={() => removeFromCart(item.id)}
                  className="w-8 h-8 rounded-lg flex items-center justify-center text-gray-300 hover:text-[#e4051e] hover:bg-[#fff0f0] transition-colors shrink-0"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M6 18L18 6M6 6l12 12"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* ── ORDER SUMMARY ── */}
          <div className="w-[320px] shrink-0 bg-white rounded-2xl border border-gray-100 p-5 sticky top-[90px]">
            <h2 className="text-[16px] font-black text-[#222] mb-5">Итого</h2>

            <div className="flex items-center justify-between mb-2 text-[14px]">
              <span className="text-gray-500">
                Товары ({items.reduce((s, i) => s + i.qty, 0)} шт.)
              </span>
              <span className="font-semibold">{fmt(totalPrice)} сум</span>
            </div>
            <div className="flex items-center justify-between mb-4 text-[14px]">
              <span className="text-gray-500">Доставка</span>
              <span className="font-semibold text-green-600">Бесплатно</span>
            </div>

            <div className="border-t border-gray-100 pt-4 mb-5 flex items-center justify-between">
              <span className="text-[15px] font-black text-[#222]">
                К оплате
              </span>
              <span className="text-[20px] font-black text-[#e4051e]">
                {fmt(total)} сум
              </span>
            </div>

            <button className="w-full py-3.5 bg-[#e4051e] hover:bg-[#c0001a] text-white font-bold text-[15px] rounded-xl transition-colors mb-3">
              Оформить заказ
            </button>
            <Link
              href="/"
              className="block w-full py-3 border border-gray-200 hover:border-gray-400 text-center text-[14px] font-semibold text-gray-600 rounded-xl transition-colors"
            >
              Продолжить покупки
            </Link>

            {/* Payment icons */}
            <div className="mt-4 pt-4 border-t border-gray-100">
              <p className="text-[11px] text-gray-400 mb-2 text-center">
                Принимаем к оплате
              </p>
              <div className="flex items-center justify-center gap-2 flex-wrap">
                {["Uzcard", "HUMO", "Click", "Payme", "VISA"].map((p) => (
                  <div
                    key={p}
                    className="h-6 px-2 bg-gray-100 rounded flex items-center justify-center"
                  >
                    <span className="text-[9px] font-bold text-gray-500">
                      {p}
                    </span>
                    {/* REPLACE with: <img src={`/payment/${p.toLowerCase()}.svg`} className="h-4 object-contain" /> */}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating buttons */}
      <a
        href="tel:+998712033333"
        className="fixed bottom-16 right-5 w-12 h-12 bg-[#e4051e] hover:bg-[#c0001a] rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 z-50"
      >
        <svg
          className="w-5 h-5 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.2"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
          />
        </svg>
      </a>
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-4 right-5 w-8 h-8 bg-[#c0c0c0] hover:bg-[#999] rounded-full flex items-center justify-center shadow transition-all z-50"
      >
        <svg
          className="w-4 h-4 text-white"
          fill="none"
          stroke="currentColor"
          strokeWidth="2.5"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            d="M5 15l7-7 7 7"
          />
        </svg>
      </button>
      <Footer/>
    </div>
  );
}
