export default function ProductCard({ name, price, image, category }) {
  return (
    <div className="bg-purple-800 bg-opacity-30 backdrop-blur-md border border-purple-600 rounded-xl shadow-lg p-5 hover:shadow-2xl transition-shadow duration-300 flex flex-col">
      <img
        src={image}
        alt={name}
        className="w-full h-48 object-cover rounded-lg mb-4 shadow-md"
      />
      <h2 className="text-white text-xl font-semibold mb-2 drop-shadow-md">{name}</h2>
      <p className="text-purple-300 mb-4 text-lg font-medium">${price}</p>
      
      <button
        className="self-start bg-yellow-300 text-black px-4 py-2 rounded-full font-semibold shadow-md hover:brightness-110 transition"
        aria-label={`Category: ${category}`}
      >
        {category}
      </button>

      <button
        className="mt-5 bg-gradient-to-r from-purple-500 via-purple-700 to-purple-900 text-white px-4 py-2 rounded-full font-semibold shadow-lg hover:scale-105 hover:brightness-110 transition-transform duration-300 mt-5"
        aria-label={`Add ${name} to cart`}
      >
        Add to Cart
      </button>
    </div>
  );
}
