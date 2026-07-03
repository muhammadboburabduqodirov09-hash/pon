"use client";
import Link from "next/link";
import { useState } from "react";

export default function about() {
  const [cityModal, setCityModal] = useState(false);
  const [selectedCity, setSelectedCity] = useState("Ташкент");

  const cities = [
    "Ташкент","Ташкентская область","Джизакская область","Наманганская область",
    "Самаркандская область","Сурхандарьинская область","Сырдарьинская область",
    "Ферганская область","Андижанская область","Бухарская область",
    "Навоийская область","Кашкадарьинская область","Хорезмская область",
    "Республика Каракалпакстан",
  ];

  const navBrands = ["Акции","Dyson","Apple","Samsung","Смартфоны","Кондиционеры",
    "Вентиляторы","Соковыжималки","Холодильники","Морозильники","Мелкая техника для кухни"];

  const stats = [
    { value: "10 лет",    label: "С 2015 года мы стараемся быть лучшими" },
    { value: "35 точек",  label: "Наш магазины по всей стране до услуги" },
    { value: "200+",      label: "Мы можем стать для вас надёжным партнёром" },
    { value: "38 900 м²", label: "Общая площадь торговых помещений" },
  ];

  const values = [
    {
      title: "Стремление к комфорту",
      desc: "Мы заботимся о вашем комфорте в каждой детали. Мы уделяем особое внимание качеству товаров, чтобы ваша покупка служила долго и надёжно. Мы делаем всё, чтобы вы чувствовали себя комфортно и уютно во время покупок, а наша команда сотрудников всегда готова помочь вам в этом.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"/>
        </svg>
      ),
    },
    {
      title: "Амбициозность",
      desc: "Наши сотрудники — это наше богатство. Мы верим, что именно они составляют главную основу нашей компании. Каждый сотрудник Mediapark обладает высоким уровнем профессионализма и стремится к своей работе как работники в большим сотрудников с клиентами, чтобы понять их потребности и предоставить товары, которые будут соответствовать их ожиданиям.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z"/>
        </svg>
      ),
    },
    {
      title: "Любознательность",
      desc: "Наша любознательность позволяет нам постоянно изучать рынок, совершенствовать нашу коллекцию and предлагать продукты, которые наилучшим образом соответствуют их запросам. Благодаря этому мы постоянно растём и расширяемся, предлагая нашим покупателям всё только новое и лучшее.",
      icon: (
        <svg className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z"/>
        </svg>
      ),
    },
  ];

  const awards = [
    { title: 'Премия "BREND 2021"', sub: "Победитель номинации Розничная торговля. Магазины бытовой техники 2021", year: "2021" },
    { title: 'Премия "TAF! 2022"',  sub: "Победитель номинации «Компании с использованием национальных...» 2022",  year: "2022" },
    { title: 'Премия "Brend 2019"', sub: "Победитель номинации «Выбор потребителей» 2019",                          year: "2019" },
    { title: 'Премия "BREND 2020"', sub: "Победитель номинации Розничная торговля. 2020",                            year: "2020" },
    { title: 'Премия "TAF! 2023"',  sub: "Победитель номинации 2023",                                               year: "2023" },
    { title: 'Премия "Brend 2018"', sub: "Победитель номинации «Выбор потребителей» 2018",                          year: "2018" },
  ];

  const brands = ["LG","artel","Apple","DeLonghi","Tefal","dyson","KÄRCHER →"];

  const [formData, setFormData] = useState({ name: "", phone: "+998", message: "", agreed: false });
  const [formSent, setFormSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.agreed) return;
    setFormSent(true);
  }

  return (
    <div className="min-h-screen bg-white font-sans text-[#222]">

      {/* ─────────────── PAGE CONTENT ─────────────── */}

      {/* ── HERO HEADLINE ── */}
      <div className="max-w-[1320px] mx-auto px-5 pt-12 pb-8">
        <h1 className="text-[32px] sm:text-[40px] font-black text-[#222] leading-tight max-w-2xl">
          Мы создаём удобство и комфорт для вас!
        </h1>
      </div>

      {/* ── ABOUT TEXT ── */}
      <div className="max-w-[1320px] mx-auto px-5 pb-10">
        <h2 className="text-[22px] font-black text-[#222] mb-4">О нас</h2>
        <p className="text-[14px] text-gray-600 leading-relaxed max-w-4xl mb-3">
          Mediapark — лидер Узбекистана в сфере торговли бытовой техникой и электроникой. Компания основана в 2015 году как первая сеть магазинов в Узбекистане. Наша компания до сегодняшнего дня постоянно ее активно и достояно реализовывала исполнение «наших соотечественников и предоставляла тем работать. На сегодняшний день компания имеет 35 филиалов, через которые магазины постоянно тойфарам и онлайн продаж.
        </p>
        <p className="text-[14px] text-gray-600 leading-relaxed max-w-4xl mb-3">
          Наши магазины — это настоящие центры удобства и удовольства. Мы можем стать для вас надёжным партнёром по услу в сфере бытовой техники и электроники. Мы предоставляем нашим клиентам и партнёрам широкий ассортимент бытовой техники и электроники. В наших магазинах представлено более 21 000 видов товаров производства более 200 брендов. Наши опытные сотрудники постараются сделать самые качественные продукцию и создадут для вас комфортные условия наравне с развитием бизнеса.
        </p>
      </div>

      {/* ── STATS ROW ── */}
      <div className="max-w-[1320px] mx-auto px-5 mb-12">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-[#f8f8f8] rounded-2xl p-5">
              <p className="text-[28px] font-black text-[#222] leading-none mb-2">{s.value}</p>
              <p className="text-[12px] text-gray-500 leading-relaxed">{s.label}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── 21 000+ + VIDEO ── */}
      <div className="max-w-[1320px] mx-auto px-5 mb-14">
        <div className="flex flex-col md:flex-row gap-6 items-stretch">
          {/* Left stat */}
          <div className="bg-[#f8f8f8] rounded-2xl p-8 flex flex-col justify-between w-full md:w-[280px] shrink-0">
            <div>
              <p className="text-[48px] font-black text-[#222] leading-none">21 000 +</p>
              <p className="text-[13px] text-gray-500 mt-3 leading-relaxed">
                Мы предоставляем вам огромный выбор из 21 000 товаров в наших магазинах.
              </p>
            </div>
            {/* Avatars row */}
            <div className="flex items-center mt-6">
              {[1,2,3,4,5].map((n) => (
                <div key={n} className={`w-9 h-9 rounded-full border-2 border-white bg-gray-200 flex items-center justify-center text-gray-400 ${n > 1 ? "-ml-2" : ""}`}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
                  </svg>
                </div>
              ))}
            </div>
          </div>

          {/* Right — video placeholder */}
          <div className="flex-1 relative rounded-2xl overflow-hidden bg-gray-200 min-h-[260px] flex items-center justify-center">
            <div className="absolute inset-0 flex flex-col items-center justify-center text-gray-400">
              <svg className="w-20 h-20 mb-2" fill="none" stroke="currentColor" strokeWidth="1" viewBox="0 0 24 24">
                <rect x="3" y="3" width="18" height="18" rx="2"/>
                <circle cx="8.5" cy="8.5" r="1.5"/>
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21"/>
              </svg>
              <img src="video-img.jpg" className="w-full"/>
            </div>
            {/* Play button overlay */}
            <button className="relative z-10 w-16 h-16 bg-white/90 hover:bg-white rounded-full flex items-center justify-center shadow-lg transition-all hover:scale-105">
              <svg className="w-7 h-7 text-[#e4051e] ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
            </button>
            {/* Label */}
            <div className="absolute bottom-4 right-4 flex items-center gap-2 bg-white/90 rounded-lg px-3 py-1.5">
              <div className="flex items-center gap-1">
                <span className="text-[12px] font-black text-[#e4051e]">MEDIA</span>
                <span className="text-[12px] font-black text-[#0B2B5E]">PARK</span>
              </div>
            </div>
            <p className="absolute bottom-20 left-1/2 -translate-x-1/2 text-[30px] font-bold text-white drop-shadow-md">Как мы работаем?</p>
          </div>
        </div>
      </div>

      {/* ── VALUES ── */}
      <div className="max-w-[1320px] mx-auto px-5 mb-14">
        <h2 className="text-[26px] font-black text-[#222] mb-6 text-center">Ценности</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {values.map((v, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl p-6 bg-white hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-[#fff0f0] rounded-xl flex items-center justify-center text-[#e4051e] mb-4">
                {v.icon}
              </div>
              <h3 className="text-[15px] font-bold text-[#222] mb-2">{v.title}</h3>
              <p className="text-[13px] text-gray-500 leading-relaxed">{v.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* ── AWARDS ── */}
      <div className="max-w-[1320px] mx-auto px-5 mb-14">
        <h2 className="text-[26px] font-black text-[#222] mb-6 text-center">Награды</h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-5">
          {awards.slice(0, 3).map((a, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden bg-white hover:shadow-md transition-shadow">
              <div className="bg-gray-100 flex items-center justify-center" style={{ height: 160 }}>
                <div className="text-center text-gray-300">
                  <svg className="w-12 h-12 mx-auto mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
                  </svg>
                  <p className="text-[10px]">Фото награды</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[14px] font-bold text-[#222] mb-1">{a.title}</p>
                <p className="text-[12px] text-gray-500 leading-relaxed">{a.sub}</p>
              </div>
            </div>
          ))}
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 mb-6">
          {awards.slice(3).map((a, i) => (
            <div key={i} className="border border-gray-200 rounded-2xl overflow-hidden bg-white hover:shadow-md transition-shadow">
              <div className="bg-gray-100 flex items-center justify-center" style={{ height: 160 }}>
                <div className="text-center text-gray-300">
                  <svg className="w-12 h-12 mx-auto mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z"/>
                  </svg>
                  <p className="text-[10px]">Фото награды</p>
                </div>
              </div>
              <div className="p-4">
                <p className="text-[14px] font-bold text-[#222] mb-1">{a.title}</p>
                <p className="text-[12px] text-gray-500 leading-relaxed">{a.sub}</p>
              </div>
            </div>
          ))}
        </div>

        {/* All awards button */}
        <div className="flex justify-center">
          <Link href="/awards" className="bg-[#e4051e] hover:bg-[#c0001a] text-white font-semibold text-[14px] px-8 py-3 rounded-xl transition-colors">
            Все награды
          </Link>
        </div>
      </div>

      {/* ── DELIVERY BANNER ── */}
      <div className="relative mb-14 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-[#1a2a1a] to-[#2a3a2a]" />
        <div className="absolute inset-0 bg-gray-700 opacity-40" />
        <div className="relative z-10 max-w-[1320px] mx-auto px-5 py-16">
          <h2 className="text-[28px] sm:text-[36px] font-black text-white leading-tight max-w-lg mb-3">
            Быстрая и надёжная доставка вместе с Mediapark
          </h2>
          <p className="text-[14px] text-gray-300 max-w-sm mb-6 leading-relaxed">
            Сотрудничаем с ведущими логистическими операторами. Доставляем товар в выбранное вами время.
          </p>
          <Link href="/contact" className="inline-block bg-[#e4051e] hover:bg-[#c0001a] text-white font-semibold text-[14px] px-6 py-3 rounded-xl transition-colors">
            Связаться с нами
          </Link>
        </div>
      </div>

      {/* ── PARTNER BRANDS ── */}
      <div className="max-w-[1320px] mx-auto px-5 mb-14">
        <p className="text-center text-[14px] text-gray-500 mb-6">Мы сотрудничаем с более чем 40 топ-компаниями</p>
        <div className="flex items-center justify-center gap-6 flex-wrap">
          {brands.map((b, i) => (
            <div key={i} className="bg-white border border-gray-200 rounded-xl px-6 py-3 flex items-center justify-center hover:shadow-md transition-shadow min-w-[100px]">
              <span className="text-[14px] font-black text-gray-600">{b}</span>
            </div>
          ))}
        </div>
      </div>

      {/* ── CONTACT FORM ── */}
      <div className="max-w-[1320px] mx-auto px-5 mb-16">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left info */}
          <div>
            <h2 className="text-[26px] font-black text-[#222] leading-snug mb-2">Вопросы. Предложения. Жалобы</h2>
            <p className="text-[14px] text-gray-500 mb-8">Напишите нам. Мы будем рады получить ваше сообщение.</p>
            <div className="flex flex-col gap-5">
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-[#fff0f0] rounded-lg flex items-center justify-center text-[#e4051e] shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] text-gray-500">Телефон (с 09:00 до 21:00)</p>
                  <a href="tel:+998712033333" className="text-[14px] font-bold text-[#222] hover:text-[#e4051e] transition-colors">+998 71 203-33-33</a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-[#fff0f0] rounded-lg flex items-center justify-center text-[#e4051e] shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <rect x="3" y="4" width="18" height="18" rx="2"/><path strokeLinecap="round" d="M16 2v4M8 2v4M3 10h18"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] text-gray-500">График работы:</p>
                  <p className="text-[14px] font-bold text-[#222]">Пн-Вс: 09:00 - 21:00</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 bg-[#fff0f0] rounded-lg flex items-center justify-center text-[#e4051e] shrink-0 mt-0.5">
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                  </svg>
                </div>
                <div>
                  <p className="text-[13px] text-gray-500">Офис</p>
                  <p className="text-[14px] font-bold text-[#222]">г. Ташкент, Шайхантахурский район, ул. Каракул, 11А</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right form */}
          <div>
            {formSent ? (
              <div className="bg-[#f0faf0] border border-green-200 rounded-2xl p-8 text-center">
                <svg className="w-12 h-12 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p className="text-[16px] font-bold text-green-700">Сообщение отправлено!</p>
                <p className="text-[13px] text-green-600 mt-1">Мы свяжемся с вами в ближайшее время.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                <div>
                  <label className="block text-[13px] text-gray-500 mb-1">Имя *</label>
                  <input type="text" required placeholder="Ваше имя" value={formData.name} onChange={e => setFormData(f => ({ ...f, name: e.target.value }))} className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-gray-50 text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e4051e] focus:bg-white transition-all" />
                </div>
                <div>
                  <label className="block text-[13px] text-gray-500 mb-1">Telephone *</label>
                  <input type="tel" required value={formData.phone} onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))} className="w-full h-11 px-4 rounded-xl border border-gray-200 bg-gray-50 text-[14px] text-gray-700 focus:outline-none focus:border-[#e4051e] focus:bg-white transition-all" />
                </div>
                <div>
                  <label className="block text-[13px] text-gray-500 mb-1">Сообщение *</label>
                  <textarea required rows={4} placeholder="Ваше сообщение..." value={formData.message} onChange={e => setFormData(f => ({ ...f, message: e.target.value }))} className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-gray-50 text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e4051e] focus:bg-white transition-all resize-none" />
                </div>
                <label className="flex items-start gap-2 cursor-pointer">
                  <input type="checkbox" checked={formData.agreed} onChange={e => setFormData(f => ({ ...f, agreed: e.target.checked }))} className="mt-0.5 accent-[#e4051e]" />
                  <span className="text-[12px] text-gray-500 leading-relaxed">
                    Вы соглашаетесь с{" "}
                    <Link href="/privacy" className="text-[#337ab7] hover:underline">Политикой конфиденциальности</Link>
                  </span>
                </label>
                <button type="submit" disabled={!formData.agreed} className="w-full h-12 bg-[#e4051e] hover:bg-[#c0001a] disabled:bg-gray-300 disabled:cursor-not-allowed text-white font-semibold text-[14px] rounded-xl transition-colors" >
                  Отправить
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* ── FOOTER ── */}
      <footer className="bg-[rgb(7,46,107)] text-gray-400">
        <div className="max-w-[1320px] mx-auto px-5 py-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
            <div className="lg:col-span-1">
              <div className="flex items-center mb-5">
                <span className="text-[22px] font-black text-white uppercase tracking-tight">MEDIA</span>
                <span className="text-[22px] font-black text-white uppercase tracking-tight">PARK</span>
              </div>
              <p className="text-[13px] text-gray-400 mb-1">Возникли вопросы? Готовы помочь:</p>
              <a href="tel:+998712033333" className="text-white font-black text-[18px] hover:text-[#e4051e] transition-colors block mb-4">+998 71 203 33 33</a>
              <p className="text-[13px] text-gray-400 mb-1">График работы:</p>
              <p className="text-white font-bold text-[13px]">Пн-Вс: 09:00 - 21:00</p>
            </div>
          </div>
        </div>
      </footer>

      {/* City selector modal logic mapping context */}
      {cityModal && (
        <div className="fixed inset-0 bg-black/50 z-[100] flex items-center justify-center p-4 animate-fade-in" onClick={() => setCityModal(false)}>
          <div className="bg-white rounded-3xl w-full max-w-[540px] p-6 relative max-h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
            <div className="flex items-center justify-between mb-4">
              <p className="text-[20px] font-black text-[#222]">Выберите регион доставки</p>
              <button onClick={() => setCityModal(false)} className="w-8 h-8 rounded-full bg-gray-50 flex items-center justify-center text-gray-400 hover:text-gray-700 transition-colors">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12"/>
                </svg>
              </button>
            </div>
            <div className="overflow-y-auto pr-1 flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {cities.map((city) => (
                  <button key={city} onClick={() => { setSelectedCity(city); setCityModal(false); }} className={`group flex items-center justify-between px-4 py-3 rounded-xl border text-[14px] text-left transition-all ${city === selectedCity ? "border-[#e4051e] bg-[#fff5f5] font-bold text-[#e4051e]" : "border-gray-100 hover:border-gray-200 text-gray-700"}`}>
                    {city}
                    <span className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${city === selectedCity ? "border-[#e4051e]" : "border-gray-300"}`}>
                      {city === selectedCity && <span className="w-2.5 h-2.5 rounded-full bg-[#e4051e]"/>}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}