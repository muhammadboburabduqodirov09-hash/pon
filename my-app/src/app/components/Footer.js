import Link from "next/link";

export default function Footer() {
  return (
    <footer className="mt-16 bg-[#1d242f] text-gray-400">
      <div className="max-w-[1320px] mx-auto px-5 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-10">
          {/* Col 1 — Logo + contact */}
          <div className="lg:col-span-1">
            <div className="flex items-center mb-5">
              <span className="text-[22px] font-black text-white uppercase tracking-tight">MEDIA</span>
              <span className="text-[22px] font-black text-white uppercase tracking-tight">PARK</span>
            </div>
            <p className="text-[13px] text-gray-400 mb-1 leading-relaxed">Возникли вопросы? Готовы помочь:</p>
            <a href="tel:+998712033333" className="text-white font-black text-[18px] hover:text-[#e4051e] transition-colors block mb-4">
              +998 71 203 33 33
            </a>
            <p className="text-[13px] text-gray-400 mb-1">График работы:</p>
            <p className="text-white font-bold text-[13px]">Ежедневно : 09:00 - 21:00</p>
          </div>

          {/* Col 2 — Payment methods */}
          <div className="lg:col-span-1">
            <p className="text-white font-bold text-[15px] mb-4">Способы оплаты</p>
            <div className="grid grid-cols-2 gap-2">
              {["Uzcard", "HUMO", "Click", "Payme", "VISA", "Mastercard"].map((pay) => (
                <div key={pay} className="bg-[#2a2b35] rounded-xl flex items-center justify-center h-14 text-white font-bold text-[13px] hover:bg-[#32333f] transition-colors cursor-pointer">
                  {pay}
                </div>
              ))}
            </div>
          </div>

          {/* Col 3 — Информация */}
          <div>
            <p className="text-white font-bold text-[15px] mb-4">Информация</p>
            {[
              { label: "О нас", href: "/about" },
              { label: "Гарантия", href: "/warranty" },
              { label: "Акция", href: "/sales" },
              { label: "Наши магазины", href: "/stores" },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="block text-[13px] text-gray-400 hover:text-white transition-colors mb-3">{l.label}</Link>
            ))}
          </div>

          {/* Col 4 — Услуги */}
          <div>
            <p className="text-white font-bold text-[15px] mb-4">Услуги</p>
            {[
              { label: "Услуги", href: "/services" },
              { label: "Способы оплаты", href: "/payment" },
              { label: "Всё о рассрочке", href: "/installment" },
              { label: "Партнёрство", href: "/partners" },
              { label: "Возврат товара", href: "/returns" },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="block text-[13px] text-gray-400 hover:text-white transition-colors mb-3">{l.label}</Link>
            ))}
          </div>

          {/* Col 5 — Для покупателей */}
          <div>
            <p className="text-white font-bold text-[15px] mb-4">Для покупателей</p>
            {[
              { label: "Доставка", href: "/delivery" },
              { label: "Связаться с нами!", href: "/contact" },
              { label: "Сервисный центр", href: "/service" },
              { label: "Оставить отзыв", href: "/reviews" },
              { label: "Вакансии", href: "/careers" },
            ].map((l) => (
              <Link key={l.label} href={l.href} className="block text-[13px] text-gray-400 hover:text-white transition-colors mb-3">{l.label}</Link>
            ))}
          </div>
        </div>

        {/* Bottom bar — social icons */}
        <div className="border-t border-[#2a2b35] mt-10 pt-6 flex items-center justify-end gap-5">
          <a href="https://t.me/mediapark_uz" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z" />
            </svg>
          </a>
          <a href="https://twitter.com/mediapark_uz" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
            </svg>
          </a>
          <a href="https://instagram.com/mediapark_uz" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
            </svg>
          </a>
          <a href="https://facebook.com/mediapark.uz" target="_blank" rel="noreferrer" className="text-gray-500 hover:text-white transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
}   