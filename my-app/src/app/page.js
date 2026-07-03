"use client";
import Header from "./components/Header";
import HeroSection from "./components/HeroSection";
import PopularProducts from "./components/PopularProducts";
import WhyMediapark from "./components/WhyMediapark";
import ServicesSection from "./components/ServicesSection";
import ArticlesSection from "./components/ArticlesSection";
import BrandsSection from "./components/BrandsSection";
import AppBanner from "./components/AppBanner";
import Footer from "./components/Footer";
export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f5f5] font-sans">
      <Header />
      <HeroSection />
      <PopularProducts />
      <WhyMediapark />
      <ServicesSection />
      <ArticlesSection />
      <BrandsSection />
      <AppBanner />
      <Footer />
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
    </div>
  );
}
