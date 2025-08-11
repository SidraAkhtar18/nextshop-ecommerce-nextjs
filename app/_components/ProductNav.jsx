'use client';

import Link from 'next/link';

export default function ProductNav() {
  return (
    <nav className="bg-gradient-to-r from-purple-700 via-purple-900 to-purple-700 bg-opacity-30 backdrop-blur-md border-b border-purple-400 px-6 py-3 sticky top-[64px] z-40">
      <div className="container mx-auto flex flex-wrap justify-between items-center gap-4">
        {/* Title */}
        <h2 className="text-xl font-bold text-white select-none drop-shadow-md">
          Shop By Category
        </h2>

        {/* Categories Links */}
        <div className="flex flex-wrap gap-6">
          <Link
            href="/products/electronics"
            className="text-white hover:text-yellow-300 font-semibold transition"
          >
            Electronics
          </Link>
          <Link
            href="/products/fashion"
            className="text-white hover:text-yellow-300 font-semibold transition"
          >
            Fashion
          </Link>
          <Link
            href="/products/homeappliances"
            className="text-white hover:text-yellow-300 font-semibold transition"
          >
            Home Appliance
          </Link>
        </div>
      </div>
    </nav>
  );
}
