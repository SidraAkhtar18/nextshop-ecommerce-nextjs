"use client";

import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-400 via-purple-300 to-purple-500 px-6">
      <div className="bg-white bg-opacity-20 backdrop-blur-lg rounded-3xl shadow-2xl max-w-md w-full p-10 text-center">
        <div className="text-9xl mb-6 select-none">😞</div>
        <h1 className="text-5xl font-extrabold text-purple-900 mb-4">
          Oops! Page Not Found
        </h1>
        <p className="text-purple-800 text-lg mb-6 leading-relaxed">
          We couldn't find the page you're looking for. <br />
          Maybe it moved or never existed.
        </p>
        <Link
          href="/"
          className="inline-block bg-gradient-to-r from-purple-700 to-purple-900 text-white font-semibold px-8 py-3 rounded-full shadow-lg hover:brightness-110 transition"
        >
          Go Back Home
        </Link>
      </div>
    </main>
  );
}
