"use client";
import Link from "next/link";
import { useState } from "react";

// Mock Data Structure representing the main categories, their specific subcategories, and brand shortcuts
const catalogData = [
  {
    id: "tv-audio",
    title: "Телевизоры, Аудио и Видео",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 20.25h12m-7.5-3v3m3-3v3M3.75 3.75h16.5A2.25 2.25 0 0122.5 6v9a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 15V6a2.25 2.25 0 012.25-2.25z" />
      </svg>
    ),
    columns: [
      {
        title: "Телевизоры и Smart-телевизоры",
        items: ["Телевизоры", "Smart TV", "HD телевизоры", "Full HD телевизоры", "4K телевизоры"],
      },
      {
        title: "Телевизоры по бренду",
        items: ["Телевизоры Samsung", "Телевизоры LG", "Телевизоры Artel", "Телевизоры Xiaomi", "Телевизоры SHIVAKI"],
      },
      {
        title: "Цифровое ТВ и аксессуары",
        items: ["Антенны для ТВ", "ТВ приставки и карты", "Кронштейны для ТВ", "ТВ подставка", "Mi Box"],
      },
      {
        title: "Видео и Фототехника",
        items: ["Умные колонки Яндекс", "Акустические системы", "Проекторы", "Экшн-камеры", "Домашние кинотеатры"],
      },
    ],
    brands: ["SAMSUNG", "LG", "artel", "Xiaomi", "SONY", "Panasonic", "YAMAHA"]
  },
  {
    id: "smartphones",
    title: "Смартфоны, телефоны, планшеты и гаджеты",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 1.5H8.25A2.25 2.25 0 006 3.75v16.5a2.25 2.25 0 002.25 2.25h7.5A2.25 2.25 0 0018 20.25V3.75a2.25 2.25 0 00-2.25-2.25H13.5m-3 0V3h3V1.5m-3 0h3M9 18h6M9 6h6" />
      </svg>
    ),
    columns: [
      {
        title: "Смартфоны",
        items: ["Apple iPhone", "Samsung Galaxy", "Xiaomi", "Vivo", "Realme"],
      },
      {
        title: "Гаджеты",
        items: ["Умные часы", "Фитнес браслеты", "Беспроводные наушники", "Портативные колонки"],
      }
    ],
    brands: ["Apple", "SAMSUNG", "Xiaomi", "Vivo"]
  },
  {
    id: "laptops",
    title: "Ноутбуки, моноблоки, игровые приставки",
    icon: (
      <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 17.25v1.007a3 3 0 01-.879 2.122L7.5 21h9l-.621-.621A3 3 0 0115 18.257V17.25m6-12V15a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 15V5.25m18 0A2.25 2.25 0 0018.75 3H5.25A2.25 2.25 0 003 5.25m18 0V12a2.25 2.25 0 01-2.25 2.25H5.25A2.25 2.25 0 013 12V5.25" />
      </svg>
    ),
    columns: [
      {
        title: "Ноутбуки",
        items: ["Игровые ноутбуки", "Для учебы и работы", "Ультрабуки", "MacBook"],
      }
    ],
    brands: ["ASUS", "Lenovo", "HP", "Apple"]
  },
  { id: "home-appliances", title: "Техника для дома", icon: <span className="text-lg">🏠</span>, columns: [], brands: [] },
  { id: "kitchen", title: "Техника для кухни", icon: <span className="text-lg">🍳</span>, columns: [], brands: [] },
  { id: "sports", title: "Спорт, хобби", icon: <span className="text-lg">⚽</span>, columns: [], brands: [] },
  { id: "garden", title: "Дом, сад, огород", icon: <span className="text-lg">🌱</span>, columns: [], brands: [] },
  { id: "kids", title: "Товары для детей", icon: <span className="text-lg">🧸</span>, columns: [], brands: [] },
  { id: "auto", title: "Всё для автомобиля", icon: <span className="text-lg">🚗</span>, columns: [], brands: [] },
  { id: "construction", title: "Строительство и ремонт", icon: <span className="text-lg">🛠️</span>, columns: [], brands: [] },
  { id: "apple-zone", title: "Apple", icon: <span className="text-lg">🍏</span>, columns: [], brands: [] },
];

const navBrands = [
  "Акции","Dyson","Apple","Samsung","Смартфоны","Кондиционеры",
  "Вентиляторы","Соковыжималки","Холодильники","Морозильники","Мелкая техника для кухни",
];

const cities = [
  "Ташкент","Ташкентская область","Джизакская область","Наманганская область",
  "Самаркандская область","Сурхандарьинская область","Сырдарьинская область",
  "Ферганская область","Андижанская область","Бухарская область",
  "Навоийская область","Кашкадарьинская область","Хорезмская область",
  "Республика Каракалпакстан",
];

export default function Header() {
  const [searchVal, setSearchVal] = useState("");
  const [cityModal, setCityModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Ташкент");
  const [loginModal, setLoginModal] = useState(false);
  const [phone, setPhone] = useState("+998");
  const [agreed, setAgreed] = useState(true);

  // ── CATALOG MENU NAVIGATION STATES ──
  const [catalogOpen, setCatalogOpen] = useState(false);
  const [activeCategoryIndex, setActiveCategoryIndex] = useState(0);

  const activeCategory = catalogData[activeCategoryIndex];

  return (
    <>
      {/* ── TOP INFO BAR ── */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-[1320px] mx-auto px-5 h-9 flex items-center justify-between text-[12px] text-gray-500">
          <div className="flex items-center gap-5">
            <a href="tel:+998712033333" className="hover:text-gray-800 transition-colors flex items-center gap-1.5">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
              </svg>
              +998 71 203-33-33
            </a>
            <button onClick={() => setCityModal(true)} className="flex items-center gap-1.5 hover:text-gray-800 transition-colors">
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
              </svg>
              {selectedCity}
            </button>
          </div>
          <div className="flex items-center gap-5">
            <Link href="/About" className="hover:text-gray-800 transition-colors">О нас</Link>
            <Link href="/blog" className="bg-[#1a1a2e] text-white px-2.5 py-0.5 rounded font-semibold hover:bg-[#2a2a4e] transition-colors flex items-center gap-1">
              Mediablog
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"/>
              </svg>
            </Link>
            <Link href="/delivery" className="hover:text-gray-800 transition-colors">Доставка</Link>
            <Link href="/stores" className="hover:text-gray-800 transition-colors">Магазины</Link>
            <Link href="/installment" className="hover:text-gray-800 transition-colors">Рассрочка</Link>
            <Link href="/contact" className="hover:text-gray-800 transition-colors">Связаться с нами!</Link>
            <button className="flex items-center gap-1 hover:text-gray-800 transition-colors">
              Русский
              <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* ── MAIN HEADER ── */}
      <div className="bg-white shadow-sm sticky top-0 z-50">
        <div className="max-w-[1320px] mx-auto px-5 h-[68px] flex items-center gap-4">
          <Link href="/" className="shrink-0">
            <div className="flex items-center">
              <span className="text-[26px] font-black text-[#e4051e] tracking-tight leading-none uppercase">MEDIA</span>
              <span className="text-[26px] font-black text-[#0B2B5E] tracking-tight leading-none uppercase">PARK</span>
            </div>
          </Link>

          {/* Catalog Button Toggle */}
          <button 
            onClick={() => setCatalogOpen(!catalogOpen)}
            className="shrink-0 flex items-center gap-2 bg-[#e4051e] hover:bg-[#c0001a] text-white text-[14px] font-semibold px-5 h-11 rounded-xl transition-colors"
          >
            {catalogOpen ? (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            ) : (
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <path strokeLinecap="round" d="M4 6h16M4 12h16M4 18h16"/>
              </svg>
            )}
            Каталог
          </button>

          <div className="flex-1 relative">
            <input
              type="text" value={searchVal} onChange={(e) => setSearchVal(e.target.value)}
              placeholder="Смартфоны"
              className="w-full h-11 pl-4 pr-14 rounded-xl border border-gray-200 bg-gray-50 text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e4051e] focus:bg-white transition-all"
            />
            <button className="absolute right-0 top-0 h-11 w-14 flex items-center justify-center bg-[#e4051e] hover:bg-[#c0001a] rounded-r-xl transition-colors">
              <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7"/><path strokeLinecap="round" d="m21 21-4.35-4.35"/>
              </svg>
            </button>
          </div>

          <div className="flex items-center gap-1 shrink-0 ml-2">
            <Link href="/orders" className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors group">
              <svg className="w-6 h-6 text-gray-500 group-hover:text-[#e4051e] transition-colors" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"/>
              </svg>
              <span className="text-[10px] text-gray-500 group-hover:text-[#e4051e] transition-colors">Статус заказа</span>
            </Link>

            <Link href="/compare" className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors group">
              <svg className="w-6 h-6 text-gray-500 group-hover:text-[#e4051e] transition-colors" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"/>
              </svg>
              <span className="text-[10px] text-gray-500 group-hover:text-[#e4051e] transition-colors">Сравнить</span>
            </Link>

            <Link href="/cart" className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors group">
              <div className="relative">
                <svg className="w-6 h-6 text-gray-500 group-hover:text-[#e4051e] transition-colors" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"/>
                </svg>
                <span className="absolute -top-2 -right-2 w-4 h-4 bg-[#e4051e] text-white text-[9px] font-bold rounded-full flex items-center justify-center">0</span>
              </div>
              <span className="text-[10px] text-gray-500 group-hover:text-[#e4051e] transition-colors">Корзина</span>
            </Link>

            <Link href="/wishlist" className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors group">
              <svg className="w-6 h-6 text-gray-500 group-hover:text-[#e4051e] transition-colors" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
              </svg>
              <span className="text-[10px] text-gray-500 group-hover:text-[#e4051e] transition-colors">Избранное</span>
            </Link>

            <button onClick={() => setLoginModal(true)} className="flex flex-col items-center gap-0.5 px-3 py-1.5 rounded-lg hover:bg-gray-100 transition-colors group">
              <svg className="w-6 h-6 text-gray-500 group-hover:text-[#e4051e] transition-colors" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
              </svg>
              <span className="text-[10px] text-gray-500 group-hover:text-[#e4051e] transition-colors">Войти</span>
            </button>
          </div>
        </div>

        {/* ── BRAND NAV BAR ── */}
        <div className="border-t border-gray-100 bg-white">
          <div className="max-w-[1320px] mx-auto px-5">
            <div className="flex items-center gap-1 overflow-x-auto scrollbar-none h-10">
              {navBrands.map((b, i) => (
                <Link key={b}
                  href={i === 0 ? "/sales" : `/${b.toLowerCase().replace(/\s+/g, "-")}`}
                  className={`shrink-0 px-3 py-1 rounded-full text-[13px] font-medium whitespace-nowrap transition-colors ${
                    i === 0 ? "bg-[#e4051e] text-white hover:bg-[#c0001a]" : "text-gray-700 hover:text-[#111]"
                  }`}
                >
                  {b}
                </Link>
              ))}
            </div>
          </div>
        </div>

        {/* ── DYNAMIC MEGA MENU POPUP PANEL ── */}
        {catalogOpen && (
          <div className="absolute top-full left-0 w-full bg-white border-t border-gray-100 shadow-xl z-40 animate-fadeIn">
            <div className="max-w-[1320px] mx-auto px-5 flex min-h-[520px]">
              
              {/* Left Column Navigation List */}
              <div className="w-[300px] border-r border-gray-100 py-4 flex flex-col gap-0.5 shrink-0 bg-gray-50/50">
                {catalogData.map((category, index) => {
                  const isActive = index === activeCategoryIndex;
                  return (
                    <button
                      key={category.id}
                      onMouseEnter={() => setActiveCategoryIndex(index)}
                      className={`w-full flex items-center gap-3 px-4 py-3 text-left transition-all rounded-l-xl ${
                        isActive
                          ? "bg-red-50/70 text-[#e4051e] font-semibold border-l-4 border-[#e4051e]"
                          : "text-gray-700 hover:bg-gray-100 hover:text-black"
                      }`}
                    >
                      <span className={`${isActive ? "text-[#e4051e]" : "text-gray-400"}`}>
                        {category.icon}
                      </span>
                      <span className="text-[14px] leading-snug">{category.title}</span>
                    </button>
                  );
                })}
              </div>

              {/* Central Content Area (Changes dynamically depending on left hover active status) */}
              <div className="flex-1 p-8">
                <h2 className="text-[22px] font-black text-gray-900 mb-6 border-b pb-2">
                  {activeCategory?.title}
                </h2>

                {activeCategory?.columns && activeCategory.columns.length > 0 ? (
                  <div className="grid grid-cols-3 gap-x-8 gap-y-6">
                    {activeCategory.columns.map((col, cIdx) => (
                      <div key={cIdx} className="flex flex-col gap-2">
                        <h3 className="text-[14px] font-black text-gray-900 uppercase tracking-wide">
                          {col.title}
                        </h3>
                        <ul className="flex flex-col gap-1.5 mt-1">
                          {col.items.map((item, iIdx) => (
                            <li key={iIdx}>
                              <Link
                                href={`/catalog/${activeCategory.id}/${item.toLowerCase().replace(/\s+/g, "-")}`}
                                onClick={() => setCatalogOpen(false)}
                                className="text-[13.5px] text-gray-500 hover:text-[#e4051e] transition-colors block py-0.5"
                              >
                                {item}
                              </Link>
                            </li>
                          ))}
                        </ul>
                        <button className="text-[12px] font-semibold text-gray-400 hover:text-gray-700 text-left mt-1 flex items-center gap-1">
                          Ещё 
                          <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7"/>
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-gray-400 text-sm mt-4 italic">
                    Раздел наполняется товарами...
                  </div>
                )}
              </div>

              {/* Right Column Brand Quick Links Grid */}
              {activeCategory?.brands && activeCategory.brands.length > 0 && (
                <div className="w-[180px] border-l border-gray-100 p-4 flex flex-col gap-2 shrink-0 bg-white">
                  {activeCategory.brands.map((brand, bIdx) => (
                    <Link
                      key={bIdx}
                      href={`/brands/${brand.toLowerCase()}`}
                      onClick={() => setCatalogOpen(false)}
                      className="w-full h-11 border border-gray-200 rounded-xl flex items-center justify-center font-black text-slate-800 hover:border-red-500 hover:text-red-500 shadow-sm hover:shadow transition-all text-[13px] tracking-wider uppercase"
                    >
                      {brand}
                    </Link>
                  ))}
                </div>
              )}

            </div>
          </div>
        )}
      </div>

      {/* ── LOGIN MODAL ── */}
      {loginModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" onClick={() => setLoginModal(false)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"/>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[460px] mx-4 p-8" onClick={e => e.stopPropagation()}>
            <button onClick={() => setLoginModal(false)}
              className="absolute top-4 right-4 w-8 h-8 rounded-full border border-gray-200 flex items-center justify-center text-gray-400 hover:text-gray-700 hover:border-gray-400 transition-colors">
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
              </svg>
            </button>
            <h2 className="text-[22px] font-black text-[#222] text-center mb-6">Вход или регистрация</h2>
            <label className="block text-[13px] font-medium text-[#222] mb-1.5">
              Телефон <span className="text-[#e4051e]">*</span>
            </label>
            <input
              type="tel" value={phone} onChange={e => setPhone(e.target.value)}
              className="w-full h-12 px-4 py-2.5 rounded-xl border border-gray-300 text-[16px] text-gray-700 focus:outline-none focus:border-[#e4051e] transition-colors mb-4"
            />
            <label className="flex items-start gap-3 cursor-pointer mb-5">
              <div className="relative shrink-0 mt-0.5" onClick={() => setAgreed(a => !a)}>
                <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-colors ${agreed ? "bg-[#e4051e] border-[#e4051e]" : "border-gray-300"}`}>
                  {agreed && (
                    <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                    </svg>
                  )}
                </div>
              </div>
              <span className="text-[13px] text-gray-600 leading-relaxed">
                Подтверждаю ознакомление и согласие с условиями{" "}
                <Link href="/offer" className="text-[#e4051e] font-semibold hover:underline" onClick={() => setLoginModal(false)}>
                  Публичная оферта
                </Link>
              </span>
            </label>
            <button
              disabled={!agreed || phone.length < 5}
              className="w-full py-3.5 bg-[#e4051e] hover:bg-[#c0001a] disabled:bg-gray-200 disabled:cursor-not-allowed text-white font-bold text-[16px] rounded-xl transition-colors mb-5"
            >
              Получить код
            </button>
            <div className="flex items-center gap-3 mb-4">
              <div className="flex-1 h-px bg-gray-100"/>
              <span className="text-[11px] text-gray-400 font-medium tracking-wider">или</span>
              <div className="flex-1 h-px bg-gray-100"/>
            </div>
            <button className="w-full flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors mb-3">
              <svg className="w-5 h-5" viewBox="0 0 24 24">
                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
              </svg>
              <span className="text-[14px] font-semibold text-gray-700">Войти через Google</span>
            </button>
            <button className="w-full flex items-center justify-center gap-3 py-3 border border-gray-200 rounded-xl hover:bg-gray-50 transition-colors">
              <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.8-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M13 3.5c.73-.83 1.94-1.46 2.94-1.5.13 1.17-.34 2.35-1.04 3.19-.69.85-1.83 1.51-2.95 1.42-.15-1.15.41-2.35 1.05-3.11z"/>
              </svg>
              <span className="text-[14px] font-semibold text-gray-700">Вход через Apple</span>
            </button>
          </div>
        </div>
      )}

      {/* ── CITY PICKER MODAL ── */}
      {cityModal && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center" onClick={() => setCityModal(false)}>
          <div className="absolute inset-0 bg-black/40 backdrop-blur-sm"/>
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[460px] mx-4 overflow-hidden" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
              <h2 className="text-[18px] font-bold text-[#222]">Выберите город</h2>
              <button onClick={() => setCityModal(false)} className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-800">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="overflow-y-auto" style={{ maxHeight: 420 }}>
              {cities.map((city) => (
                <button key={city} onClick={() => { setSelectedCity(city); setCityModal(false); }}
                  className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 group">
                  <span className={`text-[15px] transition-colors ${city === selectedCity ? "font-semibold text-[#222]" : "text-gray-700 group-hover:text-[#222]"}`}>
                    {city}
                  </span>
                  <span className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${city === selectedCity ? "border-[#e4051e]" : "border-gray-300 group-hover:border-gray-400"}`}>
                    {city === selectedCity && <span className="w-2.5 h-2.5 rounded-full bg-[#e4051e]"/>}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}