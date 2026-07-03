"use client";
import Link from "next/link";
import { useState } from "react";

import Footer from "../components/Footer";
import Header from "../components/Header";

// ── SHARED CHANNEL CARDS (shown under every tab) ─────────────────────────────
const channels = [
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"
        />
      </svg>
    ),
    title: "Позвоните нам",
    sub: "Есть вопросы? Мы поможем!",
    link: "tel:+998712033333",
    linkLabel: "+998 71 203 33 33",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Напишите нам",
    sub: "Идеи? Предложения? Мы открыты для любых вопросов!",
    link: "mailto:info@mediapark.uz",
    linkLabel: "info@mediapark.uz",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"
        />
      </svg>
    ),
    title: "Для бизнеса",
    sub: "Департамент по работе с юридическими лицами",
    link: "mailto:corporate@mediapark.uz",
    linkLabel: "corporate@mediapark.uz",
  },
  {
    icon: (
      <svg
        className="w-5 h-5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.8"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8"
        />
      </svg>
    ),
    title: "Напишите нам",
    sub: "Telegram чат помогут разобраться свашим вопросом",
    link: "https://t.me/MEDIAPARK_SUPPORT",
    linkLabel: "@MEDIAPARK_SUPPORT",
  },
];

// ── TAB 0: Контактные телефоны ────────────────────────────────────────────────
const phoneDepts = [
  {
    title: "Отдел кадров HR",
    phone: "+998 71 203 33 33",
    hours: "09:00 - 18:00",
  },
  {
    title: "Отдел маркетинга",
    phone: "+998 71 203 33 33",
    hours: "09:00 - 18:00",
  },
  {
    title: "Отдел доставки",
    phone: "+998 71 203 33 33",
    hours: "09:00 - 20:00",
  },
  {
    title: "MEDIAPARK Интернет магазин",
    phone: "+998 71 203 33 33",
    hours: "09:00 - 21:00",
  },
];

// ── TAB 1: Бренды (paginated, 12 per page) ────────────────────────────────────
const allBrands = [
  { title: "TEFAL", phone: "+998 71 249 67 67", hours: "09:00 - 18:00" },
  { title: "PREMIER", phone: "+998 33 202 41 00", hours: "09:00 - 18:00" },
  { title: "Hisense", phone: "+998 78 113 83 83", hours: "09:00 - 18:00" },
  { title: "GOODWELL", phone: "+998 71 200 55 95", hours: "09:00 - 18:00" },
  { title: "REALME", phone: "+998 90 088 04 16", hours: "09:00 - 18:00" },
  { title: "SAMSUNG", phone: "+998 90 121 31 12", hours: "09:00 - 18:00" },
  { title: "LG", phone: "+998 71 233 17 56", hours: "09:00 - 18:00" },
  { title: "XIAOMI", phone: "+998 88 122 00 06", hours: "09:00 - 18:00" },
  { title: "Vivo", phone: "+998 90 809 20 20", hours: "09:00 - 18:00" },
  { title: "Oppo", phone: "+998 94 052 66 68", hours: "09:00 - 18:00" },
  { title: "INDESIT", phone: "+998 71 202 10 99", hours: "09:00 - 16:00" },
  { title: "GEFEST", phone: "+998 71 202 10 99", hours: "09:00 - 18:00" },
];

// ── TAB 2: Кредитный отдел (paginated, 12 per page) ───────────────────────────
const allCredit = [
  {
    title: "MEDIAPARK Наманган",
    phone: "+998 95 290 44 54",
    hours: "09:00 - 20:00",
  },
  {
    title: "MEDIAPARK Хива",
    phone: "+998 93 745 16 11",
    hours: "09:00 - 19:00",
  },
  {
    title: "MEDIAPARK Беруни",
    phone: "+998 95 561 44 54",
    hours: "09:00 - 19:00",
  },
  {
    title: "MEDIAPARK Турткул",
    phone: "+998 93 843 88 77",
    hours: "10:00 - 22:00",
  },
  {
    title: "MEDIAPARK Гузар",
    phone: "+998 94 338 80 41",
    hours: "08:00 - 20:00",
  },
  {
    title: "MEDIAPARK Каттакурган",
    phone: "+998 93 334 17 00",
    hours: "08:00 - 20:00",
  },
  {
    title: "MEDIAPARK Бешкент",
    phone: "+998 91 955 75 74",
    hours: "08:00 - 20:00",
  },
  {
    title: "MEDIAPARK Зарафшан",
    phone: "+998 95 196 44 54",
    hours: "10:00 - 22:00",
  },
  {
    title: "MEDIAPARK Чимбай",
    phone: "+998 95 197 44 54",
    hours: "09:00 - 19:00",
  },
  {
    title: "MEDIAPARK Кунград",
    phone: "+998 95 193 44 54",
    hours: "09:00 - 19:00",
  },
  {
    title: "MEDIAPARK Бухара",
    phone: "+998 95 342 44 54",
    hours: "10:00 - 22:00",
  },
  {
    title: "MEDIAPARK Навои",
    phone: "+998 95 476 44 54",
    hours: "09:00 - 21:00",
  },
];

const PER_PAGE = 12;

// ── REUSABLE DEPT CARD ────────────────────────────────────────────────────────
function DeptCard({ title, phone, hours }) {
  return (
    <div className="border border-gray-200 rounded-2xl p-5 bg-white hover:shadow-md transition-shadow">
      <p className="text-[15px] font-bold text-[#222] mb-4">{title}</p>
      <p className="text-[12px] text-gray-400 mb-0.5">Номер телефона</p>
      <a
        href={`tel:${phone.replace(/\s/g, "")}`}
        className="text-[14px] font-semibold text-[#222] hover:text-[#e4051e] transition-colors block mb-4"
      >
        {phone}
      </a>
      <p className="text-[12px] text-gray-400 mb-0.5">График работы:</p>
      <p className="text-[14px] font-semibold text-[#222]">{hours}</p>
    </div>
  );
}

// ── PAGINATION ────────────────────────────────────────────────────────────────
function Pagination({ page, total, perPage, onChange }) {
  const pages = Math.ceil(total / perPage);
  if (pages <= 1) return null;
  return (
    <div className="flex items-center gap-2 mt-6">
      <button
        onClick={() => onChange(page - 1)}
        disabled={page === 1}
        className="px-4 py-2 rounded-xl border border-gray-200 text-[13px] text-gray-600 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        ← Предыдущий
      </button>
      {Array.from({ length: pages }).map((_, i) => (
        <button
          key={i}
          onClick={() => onChange(i + 1)}
          className={`w-9 h-9 rounded-xl border text-[13px] font-semibold transition-colors ${
            page === i + 1
              ? "border-[#e4051e] text-[#e4051e] bg-white"
              : "border-gray-200 text-gray-600 hover:border-gray-400"
          }`}
        >
          {i + 1}
        </button>
      ))}
      <button
        onClick={() => onChange(page + 1)}
        disabled={page === pages}
        className="px-4 py-2 rounded-xl border border-gray-200 text-[13px] text-gray-600 hover:border-gray-400 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
      >
        Следующий →
      </button>
    </div>
  );
}

// ── CHANNEL CARDS ROW ─────────────────────────────────────────────────────────
function ChannelCards() {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4">
      {channels.map((c, i) => (
        <div
          key={i}
          className="border border-gray-200 rounded-2xl p-5 bg-white hover:shadow-md transition-shadow"
        >
          <div className="w-11 h-11 bg-[#fff0f0] rounded-xl flex items-center justify-center text-[#e4051e] mb-4">
            {c.icon}
          </div>
          <p className="text-[15px] font-bold text-[#222] mb-1">{c.title}</p>
          <p className="text-[13px] text-gray-500 leading-relaxed mb-3">
            {c.sub}
          </p>
          <a
            href={c.link}
            target={c.link.startsWith("http") ? "_blank" : undefined}
            rel="noreferrer"
            className="text-[13px] font-semibold text-[#e4051e] hover:underline break-all"
          >
            {c.linkLabel}
          </a>
        </div>
      ))}
    </div>
  );
}

// ── РЕКВИЗИТЫ ─────────────────────────────────────────────────────────────────
const requisites = [
  { label: "Название", value: "Филиал Центральный ООО GRAND ELECTRA MALL" },
  {
    label: "Юридический адрес",
    value: "г. Ташкент, Шайхонтохурский район, ул. Караташ, 11А",
  },
  { label: "ИНН / КПП", value: "312683101" },
  {
    label: "Почтовый адрес",
    value: "100021, Ташкент, Шайхонтохурский район, ул. Караташ, 11А",
  },
  { label: "ОГРН", value: "47540" },
];

// ── PAGE ──────────────────────────────────────────────────────────────────────
export default function Contact() {
  const [activeTab, setActiveTab] = useState(0);
  const [brandPage, setBrandPage] = useState(1);
  const [creditPage, setCreditPage] = useState(1);
  const [formSent, setFormSent] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    message: "",
    agreed: false,
  });

  function handleSubmit(e) {
    e.preventDefault();

    // Here you could send the data to an API later
    console.log(formData);

    setFormSent(true);
  }

  const pagedBrands = allBrands.slice(
    (brandPage - 1) * PER_PAGE,
    brandPage * PER_PAGE,
  );
  const pagedCredit = allCredit.slice(
    (creditPage - 1) * PER_PAGE,
    creditPage * PER_PAGE,
  );

  return (
    <div className="min-h-screen bg-white font-sans text-[#222]">
      <Header />

      {/* BREADCRUMB */}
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
          Связаться с нами
        </p>
      </div>

      <div className="max-w-[1320px] mx-auto px-5 mt-10 mb-20">
        <h1 className="text-[32px] font-black text-[#222] mb-6">
          Связаться с нами
        </h1>

        {/* TABS */}
        <div className="flex items-center gap-3 mb-8 flex-wrap">
          {["Контактные телефоны", "Бренды", "Кредитный отдел"].map(
            (tab, i) => (
              <button
                key={tab}
                onClick={() => setActiveTab(i)}
                className={`px-5 py-2 rounded-xl border text-[14px] font-medium transition-all ${
                  activeTab === i
                    ? "border-[#e4051e] text-[#e4051e] bg-white"
                    : "border-gray-200 text-gray-600 bg-white hover:border-gray-400 hover:text-gray-800"
                }`}
              >
                {tab}
              </button>
            ),
          )}
        </div>

        {/* ── TAB 0: Контактные телефоны ── */}
        {activeTab === 0 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
              {phoneDepts.map((d, i) => (
                <DeptCard key={i} {...d} />
              ))}
            </div>
            <ChannelCards />
          </>
        )}

        {/* ── TAB 1: Бренды ── */}
        {activeTab === 1 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
              {pagedBrands.map((d, i) => (
                <DeptCard key={i} {...d} />
              ))}
            </div>
            <Pagination
              page={brandPage}
              total={allBrands.length}
              perPage={PER_PAGE}
              onChange={(p) => {
                setBrandPage(p);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            <ChannelCards />
          </>
        )}

        {/* ── TAB 2: Кредитный отдел ── */}
        {activeTab === 2 && (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-2">
              {pagedCredit.map((d, i) => (
                <DeptCard key={i} {...d} />
              ))}
            </div>
            <Pagination
              page={creditPage}
              total={allCredit.length}
              perPage={PER_PAGE}
              onChange={(p) => {
                setCreditPage(p);
                window.scrollTo({ top: 0, behavior: "smooth" });
              }}
            />
            <ChannelCards />
          </>
        )}

        {/* РЕКВИЗИТЫ */}
        <div className="mt-16">
          <h2 className="text-[24px] font-black text-[#222] mb-6">Реквизиты</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-6">
            {requisites.map((r, i) => (
              <div key={i}>
                <p className="text-[12px] text-gray-400 mb-1">{r.label}</p>
                <p className="text-[15px] font-bold text-[#222] leading-snug">
                  {r.value}
                </p>
              </div>
            ))}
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
      <div className="max-w-[1320px] mx-auto px-5 mt-20 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
          {/* Left — contact info */}
          <div>
            <h2 className="text-3xl font-bold text-[#222] leading-snug mb-3">
              Вопросы. Предложения. <br />
              Жалобы
            </h2>
            <p className="text-gray-500 mb-8">
              Напишите нам. Мы будем рады получить ваше сообщение.
            </p>

            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
                <img
                  src="/zvonok.png"
                  className="w-6 h-6 object-contain"
                  alt="Телефон"
                />
              </div>
              <div>
                <p className="font-bold text-[17px] text-[#222]">
                  Телефон
                  <span className="font-normal text-base">
                    (с 09:00 до 21:00)
                  </span>
                </p>
                <a
                  href="tel:+998712033333"
                  className="text-[#e4051e] text-[14px] hover:underline"
                >
                  +998 71 203-33-33
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
                <img
                  src="/chasi.png"
                  className="w-6 h-6 object-contain"
                  alt="График работы"
                />
              </div>
              <div>
                <p className="font-bold text-[17px] text-[#222]">
                  График работы:
                </p>
                <p className="text-[#e4051e] text-[14px]">
                  Пн-Вс: 09:00 - 21:00
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
                <img
                  src="/mesto.png"
                  className="w-6 h-6 object-contain"
                  alt="Офис"
                />
              </div>
              <div>
                <p className="font-bold text-[17px] text-[#222]">Офис</p>
                <p className="text-[#e4051e] text-[14px]">
                  г. Ташкент, Шайхонтохурский район, ул. Караташ, 11А
                </p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {formSent ? (
              <div className="bg-[#f0faf0] border border-green-200 rounded-2xl p-10 text-center">
                <svg
                  className="w-12 h-12 text-green-500 mx-auto mb-3"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
                <p className="text-[16px] font-bold text-green-700">
                  Сообщение отправлено!
                </p>
                <p className="text-[13px] text-green-600 mt-1">
                  Мы свяжемся с вами в ближайшее время.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name */}
                <div>
                  <label className="block text-[13px] font-medium text-[#222] mb-1.5">
                    Имя <span className="text-[#e4051e]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="Ваше имя"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, name: e.target.value }))
                    }
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e4051e] transition-all"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[13px] font-medium text-[#222] mb-1.5">
                    Телефон <span className="text-[#e4051e]">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, phone: e.target.value }))
                    }
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-[14px] text-gray-700 focus:outline-none focus:border-[#e4051e] transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[13px] font-medium text-[#222] mb-1.5">
                    Сообщение <span className="text-[#e4051e]">*</span>
                  </label>
                  <textarea
                    required
                    rows={5}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData((f) => ({ ...f, message: e.target.value }))
                    }
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e4051e] transition-all resize-none"
                  />
                </div>

                {/* Checkbox */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="relative shrink-0">
                    <input
                      type="checkbox"
                      checked={formData.agreed}
                      onChange={(e) =>
                        setFormData((f) => ({ ...f, agreed: e.target.checked }))
                      }
                      className="sr-only"
                    />
                    <div
                      className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-colors ${formData.agreed ? "bg-[#e4051e] border-[#e4051e]" : "border-gray-300 bg-white"}`}
                    >
                      {formData.agreed && (
                        <svg
                          className="w-3 h-3 text-white"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="3"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M5 13l4 4L19 7"
                          />
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-[13px] text-gray-600">
                    Вы соглашаетесь с{" "}
                    <Link
                      href="/privacy"
                      className="text-[#e4051e] font-semibold hover:underline"
                    >
                      Политикой конфиденциальности
                    </Link>
                  </span>
                </label>

                {/* Submit */}
                <button
                  type="submit"
                  disabled={!formData.agreed}
                  className="w-full h-13 bg-[#e4051e] hover:bg-[#c0001a] disabled:bg-gray-200 disabled:cursor-not-allowed text-white font-semibold text-[15px] rounded-xl transition-colors py-3"
                >
                  Отправить
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
