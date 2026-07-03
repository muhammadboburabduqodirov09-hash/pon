import Link from "next/link";

const SERVICES = [
  { name: "Установка Варочная панель", monthlyPrice: "16 233", price: "150 000", href: "/services/cooktop-install" },
  { name: "Установка Вытяжка", monthlyPrice: "16 233", price: "150 000", href: "/services/hood-install" },
  { name: "Установка Стиральная машина", monthlyPrice: "16 233", price: "150 000", href: "/services/washer-install" },
  { name: "Установка Телевизор", monthlyPrice: "21 645", price: "200 000", href: "/services/tv-install" },
  { name: "Установка Кондиционер 9-12-18", monthlyPrice: "64 935", price: "600 000", href: "/services/ac-install" },
];

export default function  ServicesSection() {
  return (
    <div className="max-w-[1320px] mx-auto px-5 mt-14">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[22px] font-black text-gray-900 flex items-center gap-2">
          <svg className="w-6 h-6 text-gray-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
          Сервис и услуга
        </h2>
        <Link href="/services" className="flex items-center gap-1 text-[14px] text-gray-700 font-semibold hover:text-gray-900 transition-colors border border-gray-200 rounded-lg px-4 py-1.5">
          Все
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
        {SERVICES.map((svc, i) => (
          <div key={i} className="bg-white border border-gray-200 rounded-2xl overflow-hidden hover:shadow-lg transition-all duration-200 flex flex-col">
            <div className="relative bg-gray-100 overflow-hidden" style={{ height: 200 }}>
              <div className="w-full h-full flex flex-col items-center justify-center text-gray-300">
                <svg className="w-14 h-14 mb-1" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                  <rect x="3" y="3" width="18" height="18" rx="2" />
                  <circle cx="8.5" cy="8.5" r="1.5" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21" />
                </svg>
                <p className="text-[11px]">Фото услуги</p>
              </div>
              <div className="absolute top-3 right-3 flex items-center gap-0.5 pointer-events-none">
                <span className="text-[10px] font-black text-white drop-shadow">MEDIA</span>
                <span className="text-[10px] font-black text-[#e4051e] drop-shadow">PARK</span>
              </div>
            </div>
            <div className="p-3 flex flex-col flex-1">
              <Link href={svc.href} className="text-[13px] text-gray-700 font-medium leading-snug mb-3 hover:text-[#e4051e] transition-colors line-clamp-2">
                {svc.name}
              </Link>
              <div className="inline-flex items-center border border-gray-200 rounded-full px-3 py-0.5 mb-2 self-start bg-gray-50">
                <span className="text-[11px] text-gray-600 font-medium">от {svc.monthlyPrice} сум/мес</span>
              </div>
              <div className="flex items-center justify-between mt-auto">
                <p className="text-[17px] font-bold text-gray-900">
                  {svc.price} <span className="text-[12px] font-normal text-gray-500">сум</span>
                </p>
                <button className="w-[42px] h-[42px] bg-[#e4051e] hover:bg-[#c0001a] rounded-xl flex items-center justify-center transition-colors shrink-0">
                  <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}