"use client";
import Link from "next/link";
import { useState } from "react";
import Header from "../components/Header";
import Footer from "../components/Footer";
export default function Delivery() {
  const [formData, setFormData] = useState({ name: "", phone: "+998", message: "", agreed: false });
  const [formSent, setFormSent] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.agreed) return;
    setFormSent(true);
  }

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
        <p className="text-[13px] text-gray-900 bg-gray-100 px-3 py-1 rounded-lg">Доставка</p>
      </div>

      {/* ── HERO ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-16 flex items-center gap-10">
        <div>
          <h1 className="font-bold text-3xl leading-snug">
            Покупай и выбирай удобный способ <br /> получения заказа!
          </h1>
          <br />
          <p className="text-gray-600">Доставка курьером, самовывоз — основные условия</p>
        </div>
        <div className="shrink-0">
          <img src="floor.svg" alt="Доставка" />
        </div>
      </div>

      {/* ── TABS ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-8">
        <div className="text-2xl font-bold bg-gray-100 rounded-xl w-fit px-5 py-2 flex items-center gap-7">
          <button className="bg-white py-5 rounded-lg px-10 shadow-sm text-[#e4051e]">Доставка</button>
          <button className="py-5 rounded-lg px-10 hover:bg-white transition-colors">Самовывоз</button>
        </div>
      </div>

      {/* ── EXPRESS DELIVERY ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-14 flex items-stretch gap-0">
        <div className="shrink-0 flex items-center">
          <img src="delivery2.svg" alt="Экспресс доставка" />
        </div>
        <div className="bg-gradient-to-br from-[#F1E3E3] to-[#F7EFEF] rounded-tr-[28px] rounded-br-[28px] shadow-sm pr-10 p-8 flex flex-col justify-center">
          <h2 className="text-2xl font-bold text-[#222]">Экспресс-доставка от 2 часов</h2>
          <br />
          <p className="text-gray-700">
            *При заказе до 20:00 Быстрая доставка — оперативное <br /> получение нужной техники в особых случаях.
          </p>
          <br />
          <h3 className="font-bold text-lg text-[#222]">Получи заказ максимально быстро:</h3>
          <br />
          <p className="text-gray-700">
            Добавь товары в корзину, а при оформлении заказа выбери <br />«Экспресс-доставку от 2 часов»
          </p>
          <br />
          <p className="text-gray-700">
            Укажи адрес доставки и оплати заказ онлайн или <br />электронными деньгами.
          </p>
          <br />
          <p className="text-gray-700">Ожидай доставку в течение 2 – 3 часов!</p>
        </div>
      </div>

      {/* ── STANDARD DELIVERY ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-14 flex items-center gap-10">
        <div className="shrink-0">
          <img src="delivery3.svg" alt="Стандартная доставка" />
        </div>
        <div>
          <h2 className="font-bold text-3xl text-[#222]">Стандартная доставка</h2>
          <br />
          <p className="text-gray-800">
            Стандартная доставка — актуальна всегда и максимально <br />
            безопасна как для клиентов, так и курьеров.
          </p>
          <br />
          <h3 className="text-2xl font-bold text-[#222]">Всё просто:</h3>
          <br />
          <p className="text-gray-800">Оформи заказ на сайте или в приложении, выбрав доставку.</p>
          <br />
          <p className="text-gray-800">
            Стоимость доставки будет зависеть от суммы заказа и выбора<br /> дополнительных опций.
          </p>
          <br />
          <p className="text-gray-800">
            Оплати заказ на сайте или при получении. Наслаждайся новой <br />техникой!
          </p>
        </div>
      </div>

      {/* ── CONTACT + FORM ── */}
      <div className="max-w-[1320px] mx-auto px-5 mt-20 mb-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">

          {/* Left — contact info */}
          <div>
            <h2 className="text-3xl font-bold text-[#222] leading-snug mb-3">
              Вопросы. Предложения. <br />Жалобы
            </h2>
            <p className="text-gray-500 mb-8">Напишите нам. Мы будем рады получить ваше сообщение.</p>

            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
                <img src="/zvonok.png" className="w-6 h-6 object-contain" alt="Телефон" />
              </div>
              <div>
                <p className="font-bold text-[17px] text-[#222]">
                  Телефон<span className="font-normal text-base">(с 09:00 до 21:00)</span>
                </p>
                <a href="tel:+998712033333" className="text-[#e4051e] text-[14px] hover:underline">
                  +998 71 203-33-33
                </a>
              </div>
            </div>

            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
                <img src="/chasi.png" className="w-6 h-6 object-contain" alt="График работы" />
              </div>
              <div>
                <p className="font-bold text-[17px] text-[#222]">График работы:</p>
                <p className="text-[#e4051e] text-[14px]">Пн-Вс: 09:00 - 21:00</p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full border border-gray-200 flex items-center justify-center shrink-0">
                <img src="/mesto.png" className="w-6 h-6 object-contain" alt="Офис" />
              </div>
              <div>
                <p className="font-bold text-[17px] text-[#222]">Офис</p>
                <p className="text-[#e4051e] text-[14px]">г. Ташкент, Шайхонтохурский район, ул. Караташ, 11А</p>
              </div>
            </div>
          </div>

          {/* Right — form */}
          <div>
            {formSent ? (
              <div className="bg-[#f0faf0] border border-green-200 rounded-2xl p-10 text-center">
                <svg className="w-12 h-12 text-green-500 mx-auto mb-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"/>
                </svg>
                <p className="text-[16px] font-bold text-green-700">Сообщение отправлено!</p>
                <p className="text-[13px] text-green-600 mt-1">Мы свяжемся с вами в ближайшее время.</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                {/* Name */}
                <div>
                  <label className="block text-[13px] font-medium text-[#222] mb-1.5">
                    Имя <span className="text-[#e4051e]">*</span>
                  </label>
                  <input
                    type="text" required placeholder="Ваше имя"
                    value={formData.name}
                    onChange={e => setFormData(f => ({ ...f, name: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e4051e] transition-all"
                  />
                </div>

                {/* Phone */}
                <div>
                  <label className="block text-[13px] font-medium text-[#222] mb-1.5">
                    Телефон <span className="text-[#e4051e]">*</span>
                  </label>
                  <input
                    type="tel" required
                    value={formData.phone}
                    onChange={e => setFormData(f => ({ ...f, phone: e.target.value }))}
                    className="w-full h-12 px-4 rounded-xl border border-gray-200 bg-white text-[14px] text-gray-700 focus:outline-none focus:border-[#e4051e] transition-all"
                  />
                </div>

                {/* Message */}
                <div>
                  <label className="block text-[13px] font-medium text-[#222] mb-1.5">
                    Сообщение <span className="text-[#e4051e]">*</span>
                  </label>
                  <textarea
                    required rows={5}
                    value={formData.message}
                    onChange={e => setFormData(f => ({ ...f, message: e.target.value }))}
                    className="w-full px-4 py-3 rounded-xl border border-gray-200 bg-white text-[14px] text-gray-700 placeholder-gray-400 focus:outline-none focus:border-[#e4051e] transition-all resize-none"
                  />
                </div>

                {/* Checkbox */}
                <label className="flex items-center gap-3 cursor-pointer">
                  <div className="relative shrink-0">
                    <input
                      type="checkbox"
                      checked={formData.agreed}
                      onChange={e => setFormData(f => ({ ...f, agreed: e.target.checked }))}
                      className="sr-only"
                    />
                    <div className={`w-5 h-5 rounded flex items-center justify-center border-2 transition-colors ${formData.agreed ? "bg-[#e4051e] border-[#e4051e]" : "border-gray-300 bg-white"}`}>
                      {formData.agreed && (
                        <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7"/>
                        </svg>
                      )}
                    </div>
                  </div>
                  <span className="text-[13px] text-gray-600">
                    Вы соглашаетесь с{" "}
                    <Link href="/privacy" className="text-[#e4051e] font-semibold hover:underline">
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