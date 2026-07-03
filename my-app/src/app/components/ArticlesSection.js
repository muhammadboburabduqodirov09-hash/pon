"use client";
import Link from "next/link";
import { useState } from "react";

const TAGS = [
  "Все", "Приложения", "Данные", "Программы", "Советы",
  "Ноутбук", "Облака", "Смартфон", "Компьютер", "Новости",
  "Лайфхак", "Интернет", "Современные технологии", "AI",
];

const ARTICLES = [
  {
    title: "Как выбрать телевизор для просмотра футбола: 4К, 120 Гц,...",
    desc: "В этой статье мы поможем вам разобраться, на что обратить...",
    views: 0,
    date: "10-06-2026",
    href: "/blog/tv-football",
  },
  {
    title: "Vivo представила смартфон V70 Lite 5G",
    desc: "Устройство получило 50-мегапиксельную камеру Sony и...",
    views: 12,
    date: "10-06-2026",
    href: "/blog/vivo-v70-lite",
  },
  {
    title: "Приложение Telegram снова вышло для Apple Watch",
    desc: "Приложение уже можно скачать через App Store.",
    views: 15,
    date: "09-06-2026",
    href: "/blog/telegram-watch",
  },
  {
    title: "Apple назвала победителей Design Awards 2026: среди...",
    desc: "В этом году победителей выбрали в шести категориях. В каждой...",
    views: 19,
    date: "09-06-2026",
    href: "/blog/apple-design-awards",
  },
  {
    title: "Apple представила iOS 27: что нового, какие iPhone получат...",
    desc: "Новая версия мобильной операционной системы получила...",
    views: 19,
    date: "09-06-2026",
    href: "/blog/ios-27",
  },
];

export default function ArticlesSection() {
  const [activeTag, setActiveTag] = useState("Все");

  return (
    <div className="max-w-[1320px] mx-auto px-5 mt-14">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-[22px] font-black text-[#222]">Статьи</h2>
        <Link href="/blog" className="flex items-center gap-1 text-[14px] text-[#222] font-semibold hover:text-[#e4051e] transition-colors border border-gray-200 rounded-lg px-4 py-1.5">
          Посмотреть все
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1 mb-5">
        {TAGS.map((tag) => (
          <button
            key={tag}
            onClick={() => setActiveTag(tag)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-[13px] font-medium transition-colors whitespace-nowrap
              ${activeTag === tag ? "bg-[#222] text-white" : "text-[#222] hover:text-black border border-gray-200 hover:border-gray-400 bg-white"}`}
          >
            {tag}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {ARTICLES.map((a, i) => (
          <Link key={i} href={a.href} className="group block">
            <div className="rounded-xl overflow-hidden bg-gray-100 mb-3 relative" style={{ aspectRatio: "16/9" }}>
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-300 min-h-[130px]">
                <svg className="w-10 h-10 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21" />
                </svg>
                <p className="text-[10px]">Фото статьи</p>
              </div>
              <span className="absolute bottom-2 right-2 text-[8px] text-white/50 font-bold tracking-widest pointer-events-none">MEDIABLOG</span>
            </div>
            <p className="text-[13px] font-bold text-[#222] leading-snug line-clamp-2 mb-1.5 group-hover:text-[#e4051e] transition-colors">
              {a.title}
            </p>
            <p className="text-[12px] text-gray-500 leading-relaxed line-clamp-2 mb-2">{a.desc}</p>
            <div className="flex items-center gap-3 text-[11px] text-gray-400">
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                </svg>
                {a.views}
              </span>
              <span className="flex items-center gap-1">
                <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <rect x="3" y="4" width="18" height="18" rx="2" />
                  <path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18" />
                </svg>
                {a.date}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}