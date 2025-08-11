export default function AboutPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen px-6 py-16 bg-gradient-to-br from-purple-300 via-purple-200 to-purple-400">
      <div className="bg-white bg-opacity-20 backdrop-blur-md rounded-xl shadow-lg max-w-3xl p-10 text-center">
        <h1 className="text-5xl font-extrabold mb-8 text-purple-900 drop-shadow-md">
          About NextShop 🛍️
        </h1>
        <p className="text-lg text-purple-800 mb-6">
          Welcome to <span className="font-semibold">NextShop</span> — your one-stop
          online store for all things awesome!
        </p>
        <p className="text-purple-700 leading-relaxed text-base">
          We offer high-quality products at competitive prices, from electronics to fashion.
          Our mission is to make online shopping fast, easy, and enjoyable.
          With secure payment options and quick delivery, you can shop with confidence.
        </p>
      </div>
    </div>
  );
}
