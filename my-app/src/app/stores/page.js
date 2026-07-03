"use client";
import Link from "next/link";
import { useState, useEffect } from "react";

import Header from "../components/Header";
import Footer from "../components/Footer";
const stores = [
  {
    id: 1,
    name: "Mediapark Чиланзар",
    address: "г. Ташкент, Чиланзарский район, ул. Катартал, 48",
    phone: "+998 71 203-33-33",
    hours: "09:00 – 21:00",
    lat: 41.2995,
    lng: 69.2401,
  },
  {
    id: 2,
    name: "Mediapark Юнусабад",
    address: "г. Ташкент, Юнусабадский район, пр. Амира Темура, 108",
    phone: "+998 71 203-33-33",
    hours: "09:00 – 21:00",
    lat: 41.3375,
    lng: 69.2869,
  },
  {
    id: 3,
    name: "Mediapark Мирзо-Улугбек",
    address: "г. Ташкент, Мирзо-Улугбекский район, ул. Мустакиллик, 54",
    phone: "+998 71 203-33-33",
    hours: "09:00 – 21:00",
    lat: 41.3214,
    lng: 69.3456,
  },
  {
    id: 4,
    name: "Mediapark Сергели",
    address: "г. Ташкент, Сергелийский район, ул. Янги Сергели, 1",
    phone: "+998 71 203-33-33",
    hours: "09:00 – 21:00",
    lat: 41.2201,
    lng: 69.2654,
  },
  {
    id: 5,
    name: "Mediapark Бектемир",
    address: "г. Ташкент, Бектемирский район, ул. Саноат, 12",
    phone: "+998 71 203-33-33",
    hours: "09:00 – 21:00",
    lat: 41.2789,
    lng: 69.3912,
  },
  {
    id: 6,
    name: "Mediapark Яшнабад",
    address: "г. Ташкент, Яшнабадский район, ул. Фаробий, 22",
    phone: "+998 71 203-33-33",
    hours: "09:00 – 21:00",
    lat: 41.3012,
    lng: 69.3201,
  },
];

// ── MAP COMPONENT (lazy — only runs in browser) ───────────────────────────────
  function StoreMap({ stores, activeId, onSelect }) {
  useEffect(() => {
    // Leaflet must run client-side only
    if (typeof window === "undefined") return;

    // Avoid double-init
    const container = window.L && window.L.DomUtil.get("store-map");
    if (container && container._leaflet_id) return;

    const L = window.L;
    if (!L) return;

    const map = L.map("store-map").setView([41.2995, 69.2401], 12);

    L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
      attribution: '© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>',
    }).addTo(map);

    // Custom red marker icon
    const redIcon = L.divIcon({
      className: "",
      html: `<div style="
        width:32px;height:32px;background:#e4051e;border-radius:50% 50% 50% 0;
        transform:rotate(-45deg);border:3px solid white;
        box-shadow:0 2px 8px rgba(0,0,0,0.3);
      "></div>`,
      iconSize: [32, 32],
      iconAnchor: [16, 32],
      popupAnchor: [0, -34],
    });

    stores.forEach((store) => {
      const marker = L.marker([store.lat, store.lng], { icon: redIcon })
        .addTo(map)
        .bindPopup(`
          <div style="font-family:sans-serif;min-width:180px">
            <p style="font-weight:700;font-size:14px;margin:0 0 4px">${store.name}</p>
            <p style="font-size:12px;color:#555;margin:0 0 4px">${store.address}</p>
            <p style="font-size:12px;color:#e4051e;margin:0">${store.phone}</p>
          </div>
        `);
      marker.on("click", () => onSelect(store.id));
    });

    return () => map.remove();
  }, []);

  return (
    <div
      id="store-map"
      style={{ height: "100%", width: "100%", borderRadius: "16px", zIndex: 0 }}
    />
  );
}

export default function Stores() {
  const [activeId, setActiveId] = useState(1);
  const [search, setSearch] = useState("");
  const [mapReady, setMapReady] = useState(false);

  // Load Leaflet CSS + JS dynamically
  useEffect(() => {
    if (document.getElementById("leaflet-css")) {
      setMapReady(true);
      return;
    }
    const link = document.createElement("link");
    link.id = "leaflet-css";
    link.rel = "stylesheet";
    link.href = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
    document.head.appendChild(link);

    const script = document.createElement("script");
    script.src = "https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
    script.onload = () => setMapReady(true);
    document.head.appendChild(script);
  }, []);

  const filtered = stores.filter(
    (s) =>
      s.name.toLowerCase().includes(search.toLowerCase()) ||
      s.address.toLowerCase().includes(search.toLowerCase())
  );

  const active = stores.find((s) => s.id === activeId);

  return (
    <div className="min-h-screen bg-white font-sans text-[#222]">
      <Header />

      {/* ── BREADCRUMB ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-4 flex items-center gap-2">
        <Link href="/" className="text-[13px] text-gray-500 bg-gray-100 px-3 py-1 rounded-lg hover:text-gray-700 transition-colors">
          Главная страница
        </Link>
        <svg className="w-3 h-3 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7"/>
        </svg>
        <p className="text-[13px] text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">Магазины</p>
      </div>

      {/* ── TITLE ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-10 mb-8">
        <h1 className="text-3xl font-bold text-[#222]">Наши магазины</h1>
        <p className="text-gray-500 mt-2">35 торговых точек по всему Узбекистану</p>
      </div>

      {/* ── MAIN LAYOUT: sidebar + map ── */}
      <div className="max-w-[1320px] mx-auto px-5 mb-20">
        <div className="flex gap-5" style={{ height: 620 }}>

          {/* ── SIDEBAR ── */}
          <div className="w-[360px] shrink-0 flex flex-col gap-3 overflow-y-auto pr-1">
            {/* Search */}
            <div className="relative sticky top-0 bg-white pb-2 z-10">
              <input
                type="text"
                placeholder="Поиск магазина..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full h-11 pl-4 pr-10 rounded-xl border border-gray-200 bg-gray-50 text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e4051e] focus:bg-white transition-all"
              />
              <svg className="absolute right-3 top-3 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <circle cx="11" cy="11" r="7"/><path strokeLinecap="round" d="m21 21-4.35-4.35"/>
              </svg>
            </div>

            {/* Store cards */}
            {filtered.map((store) => (
              <button
                key={store.id}
                onClick={() => setActiveId(store.id)}
                className={`w-full text-left p-4 rounded-2xl border transition-all ${
                  activeId === store.id
                    ? "border-[#e4051e] bg-[#fff5f5] shadow-sm"
                    : "border-gray-200 bg-white hover:border-gray-300 hover:shadow-sm"
                }`}
              >
                <div className="flex items-start gap-3">
                  <div className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${activeId === store.id ? "bg-[#e4051e]" : "bg-gray-100"}`}>
                    <svg className={`w-4 h-4 ${activeId === store.id ? "text-white" : "text-gray-500"}`} fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"/>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"/>
                    </svg>
                  </div>
                  <div className="min-w-0">
                    <p className={`text-[14px] font-bold leading-snug mb-1 ${activeId === store.id ? "text-[#e4051e]" : "text-[#222]"}`}>
                      {store.name}
                    </p>
                    <p className="text-[12px] text-gray-500 leading-relaxed mb-2">{store.address}</p>
                    <div className="flex items-center gap-3 text-[11px] text-gray-400">
                      <span className="flex items-center gap-1">
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <circle cx="12" cy="12" r="10"/><path strokeLinecap="round" d="M12 6v6l4 2"/>
                        </svg>
                        {store.hours}
                      </span>
                      <a
                        href={`tel:${store.phone.replace(/\s/g, "")}`}
                        onClick={(e) => e.stopPropagation()}
                        className="flex items-center gap-1 text-[#e4051e] hover:underline"
                      >
                        <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
                        </svg>
                        {store.phone}
                      </a>
                    </div>
                  </div>
                </div>
              </button>
            ))}

            {filtered.length === 0 && (
              <div className="text-center text-gray-400 py-10 text-[14px]">Магазины не найдены</div>
            )}
          </div>

          {/* ── MAP ── */}
          <div className="flex-1 rounded-2xl overflow-hidden border border-gray-200 shadow-sm relative">
            {mapReady ? (
              <StoreMap stores={stores} activeId={activeId} onSelect={setActiveId} />
            ) : (
              <div className="w-full h-full flex items-center justify-center bg-gray-50">
                <div className="text-center text-gray-400">
                  <svg className="w-10 h-10 mx-auto mb-2 animate-spin" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 12a8 8 0 018-8v8H4z"/>
                  </svg>
                  <p className="text-[13px]">Загрузка карты...</p>
                </div>
              </div>
            )}

            {/* Active store info overlay */}
            {active && (
              <div className="absolute bottom-4 left-4 right-4 bg-white rounded-xl shadow-lg p-4 z-[999] flex items-center justify-between gap-4">
                <div>
                  <p className="text-[14px] font-bold text-[#222]">{active.name}</p>
                  <p className="text-[12px] text-gray-500">{active.address}</p>
                </div>
                <a
                  href={`https://www.openstreetmap.org/directions?to=${active.lat},${active.lng}`}
                  target="_blank"
                  rel="noreferrer"
                  className="shrink-0 bg-[#e4051e] hover:bg-[#c0001a] text-white text-[12px] font-semibold px-4 py-2 rounded-xl transition-colors whitespace-nowrap"
                >
                  Маршрут →
                </a>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Floating buttons */}
      <a href="tel:+998712033333"
        className="fixed bottom-16 right-5 w-12 h-12 bg-[#e4051e] hover:bg-[#c0001a] rounded-full flex items-center justify-center shadow-xl transition-all hover:scale-110 z-50">
        <svg className="w-5 h-5 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z"/>
        </svg>
      </a>
      <button onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        className="fixed bottom-4 right-5 w-8 h-8 bg-[#c0c0c0] hover:bg-[#999] rounded-full flex items-center justify-center shadow transition-all z-50">
        <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" d="M5 15l7-7 7 7"/>
        </svg>
      </button>
      <Footer/>
    </div>
  );
}