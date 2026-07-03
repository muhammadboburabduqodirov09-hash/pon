import Header from "../components/Header";
import Footer from "../components/Footer";
export default function Installment() {
  return (
    <div>
      <Header />
      <div className="w-[80%] m-auto">
        <img src="Installment.2.ru.jpg" className=" rounded-2xl" />
      </div>
      <br />
      <br />
      <h1 className="text-3xl text-center font-bold">Выгодная рассрочка</h1>
      <br />
      <div className="w-[80%] m-auto">
        <img src="Installment.1.ru.jpg" className="rounded-2xl" />
      </div>
      <br />
      <br />
      <h1 className="text-3xl font-bold text-center">
        Мы сотрудничаем с более чем 40 топ-компаниями
      </h1>
      <br />
      <div className="flex flex-wrap justify-evenly items-center gap-10 justify-center">
        <img src="uzum_nasiya.svg" className="h-10 w-auto" />
        <img src="payme-nasiya.png" className="h-10 w-auto" />
        <img src="open.png" className="h-12 w-auto" />
        <img src="alif1.png" className="h-16 w-auto" />
        <img src="imanPay.png" className="h-10 w-auto" />
        <img src="tbc-bank.svg" className="h-10 w-auto" />
      </div>
      <br />
      <br />
      <div className="flex flex-wrap justify-evenly items-center gap-10 justify-center">
        <img src="paynet.svg" className="h-10 w-auto" />
        <img src="anorbank.svg" className="h-10 w-auto" />
        <img src="allgood.svg" className="h-10 w-auto" />
      </div>
      <br />
      <br />
      <h1 className="text-[32px] font-bold text-center">
        Почему удобно покупать в Mediapark за наличный расчёт или в рассрочку?
      </h1>
      <div>
        <div className="w-[85%] mx-auto py-16">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Card 1 */}
            <div className="group rounded-3xl border border-gray-300 bg-white p-10 transition-all duration-300 hover:border-red-500 hover:shadow-xl hover:scale-[1.03] cursor-pointer flex flex-col items-center">
              <h2 className="text-[24px] font-bold text-center leading-tight">
                Всё что нужно для
                <br />
                оформления – номер
                <br />
                телефона и ИИН
              </h2>

              <img
                src="aboutus_tolov1.svg"
                alt=""
                className="mt-10 h-72 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Card 2 */}
            <div className="group rounded-3xl border border-gray-300 bg-white p-10 transition-all duration-300 hover:border-red-500 hover:shadow-xl hover:scale-[1.03] cursor-pointer flex flex-col items-center">
              <h2 className="text-[24px] font-bold text-center leading-tight">
                Ты выбираешь лучшее
                <br />
                предложение от банков
              </h2>

              <img
                src="aboutus_tolov2.svg"
                alt=""
                className="mt-10 h-72 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>

            {/* Card 3 */}
            <div className="group rounded-3xl border border-gray-300 bg-white p-10 transition-all duration-300 hover:border-red-500 hover:shadow-xl hover:scale-[1.03] cursor-pointer flex flex-col items-center">
              <h2 className="text-[24px] font-bold text-center leading-tight">
                Предложение от всех
                <br />
                банков-партнёров за 5
                <br />
                минуты
              </h2>

              <img
                src="aboutus_tolov3.svg"
                alt=""
                className="mt-10 h-72 object-contain transition-transform duration-300 group-hover:scale-105"
              />
            </div>
          </div>
        </div>
        </div>
      <Footer />
    </div>
  );
}
