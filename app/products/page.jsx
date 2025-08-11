// app/products/page.js
import { products } from './data';
import ProductCard from "../_components/ProductCard";
export default function ProductsPage() {
  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mb-6">Our Products</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p, index) => (
          <ProductCard
            key={index}
            name={p.name}
            price={p.price}
            image={p.image}
            category={p.category}
          />
        ))}
      </div>
    </div>
  );
}
