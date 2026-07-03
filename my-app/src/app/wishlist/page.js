
import Header from "../components/Header"
import Footer from "../components/Footer"
export default function Wishlist(){
    return (
        <div>
        <Header/>
        <br/>
        <br/>
        <br/>
        <img src="xuytebe.png" className="w-20 m-auto"/>
        <br/>
        <br/>
        <h1 className="text-2xl text-center font-bold">У вас нет избранных товаров</h1>
        <br/>
        <p className="text-gray-500 text-center text-xl">Добавляйте товары в Избранное с помощью ❤️️</p>
        <br/>
        <button className="bg-red-600 rounded-xl ml-140 px-40 py-2 text-white font-bold text-lg">Назад</button>

        <Footer/>
        </div>
    )
}