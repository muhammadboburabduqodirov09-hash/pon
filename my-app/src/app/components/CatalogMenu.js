"use client";
import { useState } from "react";
import Link from "next/link";

// ─── CATALOG DATA ─────────────────────────────────────────────────────────────
const CATEGORIES = [
  {
    id: "tv",
    label: "Телевизоры, Аудио и Видео",
    icon: (
      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="2" y="3" width="20" height="14" rx="2" />
        <path strokeLinecap="round" d="M8 21h8M12 17v4" />
      </svg>
    ),
    href: "/tv",
    subcategories: [
      {
        title: "Телевизоры и Smart-телевизоры",
        items: ["Телевизоры", "Smart TV", "HD телевизоры", "Full HD телевизоры", "4K телевизоры", "Ещё"],
      },
      {
        title: "Телевизоры по бренду",
        items: ["Телевизоры Samsung", "Телевизоры LG", "Телевизоры Artel", "Телевизоры Xiaomi", "Телевизоры SHIVAKI", "Ещё"],
      },
      {
        title: "Видео и Фототехника",
        items: ["Умные колонки Яндекс", "Акустические системы", "Проекторы", "Экшн-камеры", "Домашние кинотеатры", "Ещё"],
      },
      {
        title: "Цифровое ТВ и аксессуары",
        items: ["Антенны для ТВ", "ТВ приставки и карты", "Кронштейны для ТВ", "ТВ подставка", "Mi Box"],
      },
    ],
    brands: [
      { name: "samsung", label: "SAMSUNG", color: "text-[#1428a0]" },
      { name: "lg", label: "LG", color: "text-[#a50034]" },
      { name: "artel", label: "artel", color: "text-[#007a43]" },
      { name: "xiaomi", label: "mi XIAOMI", color: "text-[#ff6700]" },
      { name: "sony", label: "SONY", color: "text-black" },
      { name: "panasonic", label: "Panasonic", color: "text-[#003087]" },
      { name: "yamaha", label: "YAMAHA", color: "text-[#5e2750]" },
    ],
  },
  {
    id: "phones",
    label: "Смартфоны, телефоны, планшеты и гаджеты",
    icon: (
      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="2" />
        <circle cx="12" cy="17" r="1" fill="currentColor" />
      </svg>
    ),
    href: "/smartphones",
    subcategories: [
      {
        title: "Смартфоны",
        items: ["Apple iPhone", "Samsung Galaxy", "Xiaomi", "vivo", "realme", "Все смартфоны"],
      },
      {
        title: "Планшеты",
        items: ["iPad", "Samsung Tab", "Xiaomi Pad", "Все планшеты"],
      },
      {
        title: "Гаджеты",
        items: ["Смарт-часы", "Наушники TWS", "Фитнес-браслеты", "Электронные книги"],
      },
    ],
    brands: [
      { name: "apple", label: "Apple", color: "text-black" },
      { name: "samsung", label: "SAMSUNG", color: "text-[#1428a0]" },
      { name: "xiaomi", label: "mi XIAOMI", color: "text-[#ff6700]" },
    ],
  },
  {
    id: "laptops",
    label: "Ноутбуки, моноблоки, игровые приставки",
    icon: (
      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="2" y="4" width="20" height="13" rx="2" />
        <path strokeLinecap="round" d="M2 20h20" />
      </svg>
    ),
    href: "/laptops",
    subcategories: [
      {
        title: "Ноутбуки",
        items: ["MacBook", "Ноутбуки Samsung", "Ноутбуки Lenovo", "Ноутбуки HP", "Игровые ноутбуки"],
      },
      {
        title: "Приставки",
        items: ["PlayStation 5", "Xbox Series X", "Nintendo Switch"],
      },
      {
        title: "Периферия",
        items: ["Мониторы", "Клавиатуры", "Мыши", "Веб-камеры"],
      },
    ],
    brands: [
      { name: "apple", label: "Apple", color: "text-black" },
      { name: "samsung", label: "SAMSUNG", color: "text-[#1428a0]" },
      { name: "asus", label: "ASUS", color: "text-blue-600" },
    ],
  },
  {
    id: "home",
    label: "Техника для дома",
    icon: (
      <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
        <rect x="5" y="2" width="14" height="20" rx="1" />
        <path strokeLinecap="round" d="M9 6h6M9 10h6M9 14h4" />
      </svg>
    ),
    href: "/home-appliances",
    subcategories: [
      {
        title: "Стирка",
        items: ["Стиральные машины", "Сушильные машины", "Утюги", "Отпариватели"],
      },
      {
        title: "Уборка",
        items: ["Пылесосы", "Роботы-пылесосы", "Мойщики окон", "Пароочистители"],
      },
    ],
    brands: [
      { name: "dyson", label: "Dyson", color: "text-black" },
      { name: "artel", label: "artel", color: "text-[#007a43]" },
    ],
  },
];

export default function CatalogMenu({ open, onClose }) {
  const [activeId, setActiveId] = useState(CATEGORIES[0].id);
  const active = CATEGORIES.find((c) => c.id === activeId) ?? CATEGORIES[0];

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 z-40 bg-black/30"
        onClick={onClose}
      />

      {/* Dropdown panel */}
      <div className="absolute left-0 right-0 z-50 bg-white shadow-2xl border-t border-gray-100 flex rounded-b-3xl max-w-[1320px] mx-auto min-h-[520px]"
        style={{ top: "100%", maxHeight: "calc(100vh - 120px)" }}
      >
        {/* ── LEFT: Category List ── */}
        <div className="w-[300px] shrink-0 border-r border-gray-100 overflow-y-auto py-2 bg-white">
          {CATEGORIES.map((cat) => {
            const isSelected = activeId === cat.id;
            return (
              <button
                key={cat.id}
                onMouseEnter={() => setActiveId(cat.id)}
                onClick={() => setActiveId(cat.id)}
                className={`w-full flex items-center gap-3 px-5 py-3.5 text-left text-[14px] transition-all
                  ${isSelected
                    ? "bg-[#fff5f5] text-[#e4051e] font-semibold rounded-r-lg"
                    : "text-gray-700 hover:bg-gray-50 hover:text-gray-900 font-normal"
                  }`}
              >
                <span className={isSelected ? "text-[#e4051e]" : "text-gray-400"}>
                  {cat.icon}
                </span>
                <span className="leading-tight">{cat.label}</span>
              </button>
            );
          })}
        </div>

        {/* ── MIDDLE: Subcategories ── */}
        <div className="flex-1 overflow-y-auto px-10 py-8 bg-white flex flex-col justify-between">
          <div>
            <h2 className="text-[22px] font-bold text-gray-900 mb-8">{active.label}</h2>
            <div className="grid grid-cols-3 gap-x-12 gap-y-8">
              {active.subcategories.map((sub) => (
                <div key={sub.title} className="flex flex-col">
                  <p className="text-[14px] font-bold text-gray-900 mb-3.5 leading-snug">{sub.title}</p>
                  <ul className="space-y-2.5">
                    {sub.items.map((item) => {
                      const isMoreTrigger = item === "Ещё";
                      return (
                        <li key={item}>
                          <Link
                            href={`${active.href}/${item.toLowerCase().replace(/\s+/g, "-")}`}
                            onClick={onClose}
                            className={`text-[13px] transition-colors flex items-center gap-1
                              ${isMoreTrigger 
                                ? "text-gray-400 font-medium hover:text-[#e4051e]" 
                                : "text-gray-400 hover:text-[#e4051e]"
                              }`}
                          >
                            {item}
                            {isMoreTrigger && (
                              <svg className="w-3 h-3 text-gray-400 group-hover:text-[#e4051e]" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                              </svg>
                            )}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── RIGHT: Selected Category Brands ── */}
        <div className="w-[180px] shrink-0 border-l border-gray-100 py-6 px-4 overflow-y-auto bg-white flex flex-col gap-2.5">
          {active.brands?.map((b) => (
            <Link
              key={b.name}
              href={`/brands/${b.name}`}
              onClick={onClose}
              className="flex items-center justify-center h-[54px] w-full bg-white border border-gray-100 rounded-xl hover:shadow-sm hover:border-gray-200 transition-all px-3"
            >
              <span className={`text-[14px] font-extrabold uppercase tracking-wider ${b.color} text-center leading-none`}>
                {b.label}
              </span>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}