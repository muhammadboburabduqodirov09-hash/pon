import { Scale } from "lucide-react";
import Link from "next/link";
import Header from "../components/Header";
import Footer from "../components/Footer";
export default function EmptyCompare() {
  return (
    <div>
        <Header/>
    <div className="min-h-[70vh] flex items-center justify-center">
      <div className="text-center max-w-md">
        {/* Icon */}
        <div className="mx-auto mb-8 flex h-20 w-20 items-center justify-center rounded-3xl bg-red-50">
          <Scale className="h-9 w-9 text-red-600" strokeWidth={2} />
        </div>

        {/* Heading */}
        <h2 className="text-2xl font-bold text-slate-900 mb-5">
          Сравним что-нибудь?
        </h2>

        {/* Description */}
        <p className=" text-gray-500 leading-relaxed mb-10">
          Добавляйте товары в сравнение характеристик
          <br />и выбирайте самый подходящий для вас товар.
        </p>

        {/* Button */}
        <Link
          href="/catalog"
          className="inline-flex items-center justify-center w-60 h-16 rounded-2xl bg-red-600 text-white  font-semibold transition hover:bg-red-700"
        >
          Перейти в каталог
        </Link>
      </div>
    </div>
    <Footer/>
    </div>
  );
}
