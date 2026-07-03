export default function AppBanner() {
  return (
    <div className="relative w-full max-w-[1320px] mx-auto bg-[#f8f9fa] rounded-3xl overflow-hidden min-h-[340px] md:min-h-[380px] flex items-center px-6 sm:px-12 md:px-16 my-8">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 w-full items-center relative z-10 py-8 md:py-0">
        {/* Left: Text + store badges */}
        <div className="md:col-span-5 flex flex-col justify-center">
          <div className="flex items-center mb-6">
            <span className="text-[24px] font-black text-[#e4051e] uppercase tracking-tight">MEDIA</span>
            <span className="text-[24px] font-black text-[#1d242f] uppercase tracking-tight">PARK</span>
          </div>
          <h2 className="text-[28px] sm:text-[32px] md:text-[36px] font-black text-[#1d242f] leading-tight mb-4">
            Твой магазин в Твоём телефоне
          </h2>
          <p className="text-[14px] sm:text-[15px] text-gray-500 max-w-[380px] leading-relaxed mb-8">
            Найдите смартфоны, планшеты и все виды актуальной электроники в мобильном приложении MEDIAPARK.
          </p>
          <div className="flex flex-wrap gap-2">
            <a href="#" className="bg-black hover:bg-gray-900 transition-colors text-white rounded-xl flex items-center px-4 py-2 w-[135px] h-[42px] border border-gray-800">
              <svg className="w-5 h-5 mr-2" viewBox="0 0 24 24" fill="currentColor">
                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.04-2.13.64-2.82 1.45-.6.7-1.13 1.84-.99 2.94.1.08.31.12.4.12.91 0 2.03-.59 2.42-1.45z" />
              </svg>
              <div className="flex flex-col leading-none">
                <span className="text-[9px] text-gray-400 uppercase tracking-wider">доступно в</span>
                <span className="text-[13px] font-semibold">App Store</span>
              </div>
            </a>
            <a href="#" className="bg-black hover:bg-gray-900 transition-colors text-white rounded-xl flex items-center px-4 py-2 w-[135px] h-[42px] border border-gray-800">
              <div className="flex flex-col leading-none">
                <span className="text-[9px] text-gray-400 uppercase tracking-wider">доступно в</span>
                <span className="text-[13px] font-semibold">Google Play</span>
              </div>
            </a>
            <a href="#" className="bg-black hover:bg-gray-900 transition-colors text-white rounded-xl flex items-center px-4 py-2 w-[135px] h-[42px] border border-gray-800">
              <div className="flex flex-col leading-none">
                <span className="text-[9px] text-gray-400 uppercase tracking-wider">доступно в</span>
                <span className="text-[13px] font-semibold">App Gallery</span>
              </div>
            </a>
          </div>
        </div>

        {/* Middle: QR Code */}
        <div className="md:col-span-3 flex flex-col items-center justify-center relative">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100">
            <img src="qrcode.svg" className="w-[80%]" alt="QR Code" />
          </div>
        </div>

        {/* Right: Phone mockup */}
        <div className="md:col-span-4 relative self-end h-full min-h-[300px] md:min-h-0 md:absolute md:right-0 md:bottom-0 md:w-[38%] flex items-end">
          <img src="phone.webp" alt="Mediapark app on phone" />
        </div>
      </div>
    </div>
  );
}