import Link from "next/link";

export default function CategoryCard({ image, label, href = "#" }) {
  return (
    <Link
      href={href}
      className="flex items-center justify-between bg-white border border-gray-200 rounded-xl px-4 py-3 hover:shadow-md hover:border-[#e4051e] transition-all group overflow-hidden"
    >
      <span className="text-[14px] font-semibold text-gray-800 group-hover:text-[#e4051e] transition-colors leading-tight">
        {label}
      </span>
      {image ? (
        <img src={image} alt={label} className="w-20 h-16 object-contain" />
      ) : (
        <div className="w-20 h-16 flex items-center justify-center text-gray-200">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
            <rect x="3" y="3" width="18" height="18" rx="2" />
            <circle cx="8.5" cy="8.5" r="1.5" />
            <path strokeLinecap="round" strokeLinejoin="round" d="M21 15l-5-5L5 21" />
          </svg>
        </div>
      )}
    </Link>
  );
}