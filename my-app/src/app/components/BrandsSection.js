import Link from "next/link";

const BRANDS_ROW1 = [
  { name: "LG", href: "/brands/lg", logo: "/brands/LG.webp" },
  { name: "Artel", href: "/brands/artel", logo: "/brands/artell.png" },
  { name: "Apple", href: "/brands/idina", logo: "/brands/idina.webp" },
  { name: "DeLonghi", href: "/brands/chozahu", logo:'/brands/chozahu.webp' },
  { name: "Tefal", href: "/brands/tefal", logo: '/brands/tefal.png' },
  { name: "Dyson", href: "/brands/dyson", logo: '/brands/dyson.png' },
];

const BRANDS_ROW2 = [
  { name: "KÄRCHER", href: "/brands/karcher.png", logo: '/brands/karcher.png' },
  { name: "vivo", href: "/brands/vivo", logo: '/brands/vivo.png' },
  { name: "smeg", href: "/brands/smeg", logo: '/brands/smeg.png' },
  { name: "Rowenta", href: "/brands/rowenta", logo: '/brands/rowenta.png' },
  { name: "BORK", href: "/brands/bork", logo: '/brands/bork.png' },
  { name: "SAMSUNG", href: "/brands/samsungi", logo: '/brands/samsungi.png' },
];

function BrandCard({ name, href, logo }) {
  return (
    <Link
      href={href}
      className="bg-white border border-gray-200 rounded-2xl h-[90px] flex items-center justify-center hover:shadow-md hover:border-gray-300 transition-all group"
    >
      {logo ? (
        <img src={logo} alt={name} className="h-12 object-contain" />
      ) : (
        <span className="text-[15px] font-black text-gray-600 group-hover:text-gray-900 transition-colors px-2 text-center">
          {name}
        </span>
      )}
    </Link>
  );
}

export default function BrandsSection() {
  return (
    <div className="max-w-[1320px] mx-auto px-5 mt-12">
      <div className="flex items-center justify-between mb-5">
        <h2 className="text-[22px] font-black text-[#222]">Популярные бренды</h2>
        <Link href="/brands" className="flex items-center gap-1 text-[14px] text-[#222] font-semibold hover:text-[#e4051e] transition-colors">
          Все
          <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </Link>
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3 mb-3">
        {BRANDS_ROW1.map((b, i) => <BrandCard key={i} {...b} />)}
      </div>
      <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-3">
        {BRANDS_ROW2.map((b, i) => <BrandCard key={i} {...b} />)}
      </div>
    </div>
  );
}