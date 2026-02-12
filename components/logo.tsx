import Link from "next/link"

export default function Logo() {
  return (
    <Link href="/" className="flex-shrink-0">
      <div className="flex items-center gap-2">
        {/* Shopping Bag Icon */}
        <div className="bg-primary text-white p-2 rounded-lg">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="9" cy="21" r="1" />
            <circle cx="20" cy="21" r="1" />
            <path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6" />
          </svg>
        </div>
        {/* Text */}
        <div className="flex flex-col leading-tight">
          <span className="text-sm font-bold text-gray-600">90</span>
          <span className="text-xl font-black text-primary">SUPERSTORE</span>
        </div>
      </div>
    </Link>
  )
}
