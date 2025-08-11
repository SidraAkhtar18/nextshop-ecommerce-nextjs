import Link from 'next/link';

const categories = [
  {
    name: 'Electronics',
    href: '/products/electronics',
    img: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Fashion',
    href: '/products/fashion',
    img: 'https://images.unsplash.com/photo-1521334884684-d80222895322?q=80&w=600&auto=format&fit=crop',
  },
  {
    name: 'Home Appliances',
    href: '/products/homeappliances',
    img: 'https://images.unsplash.com/photo-1588436706487-9d55d73a39e3?q=80&w=600&auto=format&fit=crop',
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-purple-600 via-purple-400 to-purple-700 flex flex-col items-center px-4 sm:px-6 md:px-12 py-8 md:py-12">

      {/* Hero Section */}
      <section className="max-w-4xl text-center mt-30 md:mb-12  md:mt-10 px-2">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white drop-shadow-lg mb-4 md:mb-6 leading-tight">
          Welcome to NextShop 🛍️
        </h1>
        <p className="text-base sm:text-lg md:text-xl text-purple-200 mb-6 md:mb-8 max-w-xl mx-auto leading-relaxed">
          Discover the best products in electronics, fashion, and home appliances.
          Shop fast, shop easy, shop smart.
        </p>
        <Link
          href="/products"
          className="inline-block bg-gradient-to-r from-purple-900 to-purple-700 px-10 sm:px-14 py-3 sm:py-4 rounded-full text-white font-semibold shadow-lg hover:scale-105 hover:brightness-110 transition-transform duration-300"
          aria-label="Shop All Products"
        >
          Shop All Products
        </Link>
      </section>

<section className="w-full max-w-6xl px-4 md:px-0">
  <h2 className="text-white text-2xl sm:text-3xl text-center font-bold mb-4 sm:mb-6">
    Shop By Category
  </h2>
  <div
    className="flex flex-col md:flex-row md:space-x-8 space-y-6 md:space-y-0 justify-center px-0 md:px-0"
    // removed md:overflow-x-auto and no-scrollbar classes
    // removed scrollPaddingLeft, scrollPaddingRight, scrollSnapType styles
  >
    {categories.map(({ name, href, img }) => (
      <Link
        key={name}
        href={href}
        className="relative w-full h-40 md:w-48 md:h-48 rounded-xl overflow-hidden shadow-lg cursor-pointer flex-shrink-0
                   bg-gradient-to-tr from-purple-700 via-purple-900 to-purple-800 hover:scale-105 hover:shadow-2xl
                   transition-transform duration-300"
        aria-label={`Shop ${name} category`}
        // removed scrollSnapAlign style
      >
        <img
          src={img}
          alt={`${name} category`}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50 flex items-center justify-center rounded-xl" />
        <h3 className="absolute inset-0 flex items-center justify-center text-white text-lg md:text-xl font-extrabold drop-shadow-lg text-center px-2">
          {name}
        </h3>
      </Link>
    ))}
  </div>
</section>


    </main>
  );
}
