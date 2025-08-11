'use client';

import Link from 'next/link';
import { useState } from 'react';

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <nav className="fixed w-full top-0 left-0 z-50 bg-gradient-to-r from-purple-700 via-purple-900 to-purple-700 bg-opacity-30 backdrop-blur-md border-b border-purple-400">
      <div className="container mx-auto flex justify-between items-center px-6 py-4">
        {/* Logo */}
        <Link
          href="/"
          className="text-2xl font-extrabold text-white drop-shadow-lg select-none"
          onClick={() => setMenuOpen(false)}
        >
          NextShop 🛍️
        </Link>

        {/* Hamburger button (mobile only) */}
        <button
          className="md:hidden text-white focus:outline-none"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle menu"
        >
          <svg
            className="w-8 h-8"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            {menuOpen ? (
              <path d="M6 18L18 6M6 6l12 12" /> // X icon
            ) : (
              <path d="M3 12h18M3 6h18M3 18h18" /> // Hamburger icon
            )}
          </svg>
        </button>

        {/* Desktop menu (hidden on mobile) */}
        <div className="hidden md:flex gap-6">
          <Link
            href="/"
            className="text-white hover:text-yellow-300 font-semibold"
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-white hover:text-yellow-300 font-semibold"
          >
            Products
          </Link>
          <Link
            href="/about"
            className="text-white hover:text-yellow-300 font-semibold"
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-white hover:text-yellow-300 font-semibold"
          >
            Contact
          </Link>
        </div>
      </div>

      {/* Mobile menu (below navbar on mobile) */}
      <div
        className={`md:hidden bg-gradient-to-b from-purple-900/70 to-purple-700/50 backdrop-blur-md border-b border-purple-400 transition-max-height duration-300 ease-in-out overflow-hidden ${
          menuOpen ? 'max-h-96' : 'max-h-0'
        }`}
      >
        <div className="flex flex-col px-6 py-4 space-y-4">
          <Link
            href="/"
            className="text-white hover:text-yellow-300 font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            Home
          </Link>
          <Link
            href="/products"
            className="text-white hover:text-yellow-300 font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            Products
          </Link>
          <Link
            href="/about"
            className="text-white hover:text-yellow-300 font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            About
          </Link>
          <Link
            href="/contact"
            className="text-white hover:text-yellow-300 font-semibold"
            onClick={() => setMenuOpen(false)}
          >
            Contact
          </Link>
        </div>
      </div>
    </nav>
  );
}
