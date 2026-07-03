"use client";

const CITIES = [
  "Ташкент",
  "Ташкентская область",
  "Джизакская область",
  "Наманганская область",
  "Самаркандская область",
  "Сурхандарьинская область",
  "Сырдарьинская область",
  "Ферганская область",
  "Андижанская область",
  "Бухарская область",
  "Навоийская область",
  "Кашкадарьинская область",
  "Хорезмская область",
  "Республика Каракалпакстан",
];

export default function CityModal({ selectedCity, onSelect, onClose }) {
  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center"
      onClick={onClose}
    >
      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />
      <div
        className="relative bg-white rounded-2xl shadow-2xl w-full max-w-[460px] mx-4 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-5 border-b border-gray-100">
          <h2 className="text-[18px] font-bold text-[#222]">Выберите город</h2>
          <button
            onClick={onClose}
            className="w-8 h-8 flex items-center justify-center rounded-full hover:bg-gray-100 transition-colors text-gray-500 hover:text-gray-800"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2.2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>
        </div>
        <div className="overflow-y-auto" style={{ maxHeight: 420 }}>
          {CITIES.map((city) => (
            <button
              key={city}
              onClick={() => {
                onSelect(city);
                onClose();
              }}
              className="w-full flex items-center justify-between px-6 py-4 text-left hover:bg-gray-50 transition-colors border-b border-gray-100 last:border-0 group"
            >
              <span
                className={`text-[15px] transition-colors ${city === selectedCity ? "font-semibold text-[#222]" : "text-gray-700 group-hover:text-[#222]"}`}
              >
                {city}
              </span>
              <span
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 transition-colors ${city === selectedCity ? "border-[#e4051e]" : "border-gray-300 group-hover:border-gray-400"}`}
              >
                {city === selectedCity && (
                  <span className="w-2.5 h-2.5 rounded-full bg-[#e4051e]" />
                )}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}