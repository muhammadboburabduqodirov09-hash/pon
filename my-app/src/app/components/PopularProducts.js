import Link from "next/link";
import ProductCard from "./ProductCard";
import CategoryCard from "./CategoryCard";

const CATEGORIES = [
  { label: "Смартфоны", href: "/smartphones", image: "/phones.webp" },
  { label: "Кондиционеры", href: "/conditioner", image: "/conditioner.webp" },
  { label: "Холодильники", href: "/fridges", image: "/fridge.webp" },
  { label: "Телевизоры", href: "/tvs", image: "/tv.webp" },
  { label: "Стиральные машины", href: "/washers", image: "/washer.webp" },
  { label: "Ноутбуки", href: "/laptops", image: "/laptop.webp" },
  { label: "Пылесосы", href: "/vacuums", image: "/vacuum.webp" },
  { label: "Соковыжималки", href: "/juicers", image: "/juicer.webp" },
  { label: "Кулеры для воды", href: "/water-coolers", image: "/water-cooler.webp" },
  { label: "Электрочайники", href: "/kettles", image: "/kettle.webp" },
  { label: "Все категории →", href: "/categories", },
];

const PRODUCTS = [
  {
    badge: "New 2026",
    badgeVariant: "new",
    name: "Кофемашина DeLonghi Eletta Ultra ECAM470.85.MB",
    monthlyPrice: "1 688 201",
    price: "15 599 000",
    href: "/product/delonghi-eletta-ultra",
  },
  {
    badge: "-24%",
    badgeVariant: "discount",
    name: "Пылесос Artel VCB 0316 Black",
    monthlyPrice: "86 571",
    oldPrice: "1 079 000",
    price: "818 000",
    href: "/product/artel-vcb-031",
  },
  {
    badge: "-10%",
    badgeVariant: "sale",
    name: "Samsung Galaxy A55 256GB",
    monthlyPrice: "390 000",
    oldPrice: "4 799 990",
    price: "4 299 990",
    href: "/product/samsung-galaxy-a55",
  },
  {
    badge: "New 2026",
    badgeVariant: "new",
    name: 'MacBook Air 13" M3 8GB 256GB',
    monthlyPrice: "1 400 000",
    oldPrice: "16 500 000",
    price: "14 999 990",
    href: "/product/macbook-air-m3",
  },
  {
    badge: "-18%",
    badgeVariant: "discount",
    name: "Sony WH-1000XM5 Wireless Headphones",
    monthlyPrice: "199 000",
    oldPrice: "2 699 990",
    price: "2 199 990",
    href: "/product/sony-wh1000xm5",
  },
  {
    badge: "-16%",
    badgeVariant: "sale",
    name: 'Samsung 55" QLED 4K Smart TV',
    monthlyPrice: "680 000",
    oldPrice: "8 999 990",
    price: "7 499 990",
    href: "/product/samsung-55-qled",
  },
  {
    name: "Apple Watch Series 9 GPS 45mm",
    monthlyPrice: "299 000",
    oldPrice: "3 699 990",
    price: "3 299 990",
    href: "/product/apple-watch-s9",
  },
  {
    badge: "New 2026",
    badgeVariant: "new",
    name: "Dyson V15 Detect Absolute Cordless",
    monthlyPrice: "520 000",
    price: "5 799 000",
    href: "/product/dyson-v15",
  },
];

export default function PopularProducts() {
  return (
    <>
      {/* CATEGORY GRID */}
      <div className="max-w-[1320px] mx-auto px-5 mt-8">
        <h2 className="text-[20px] font-black text-gray-900 mb-4">
          Медиапарк — Эксперт по бытовой техники и электроники в Узбекистане
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
         {CATEGORIES.map((cat, i) => (
  <CategoryCard
    key={i}
    label={cat.label}
    href={cat.href}
    image={cat.image}
  />))}
        </div>
      </div>

      {/* PRODUCTS GRID */}
      <div className="max-w-[1320px] mx-auto px-5 mt-10">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-[20px] font-black text-gray-900">Популярные товары</h2>
          <Link href="/products" className="text-[13px] text-[#e4051e] font-semibold hover:underline flex items-center gap-1">
            Все товары
            <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-4 xl:grid-cols-5 gap-4">
          {PRODUCTS.map((p, i) => (
            <ProductCard key={i} {...p} />
          ))}
        </div>
      </div>
    </>
  );
}