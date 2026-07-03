import Header from "../components/Header";
import Footer from "../components/Footer";
import Link from "next/link";
import { Search } from "lucide-react";

export default function Order() {
  return (
    <div className="text-center">
      <Header />
      <img src="korobka.png" className="m-auto mt-10" />
      <br />
      <h1 className="font-bold text-2xl">Статус заказа</h1>
      <br />
      <p className="text-gray-400 ">
        Для проверки статуса заказа введите номер заказа.
      </p>
      <br/>
      <div className="relative w-full max-w-4xl ml-75">
        <input
          type="text"
          placeholder=""
          className="w-130 h-16 rounded-3xl border border-blue-900 bg-white px-6 pr-16 text-lg outline-none focus:ring-2 focus:ring-blue-500"
        />

        <Search
          size={30}
          className="absolute right-5 top-1/2 -translate-y-1/2 text-gray-500 cursor-pointer mr-45"
        />
      </div>

      <Footer />
    </div>
  );
}
