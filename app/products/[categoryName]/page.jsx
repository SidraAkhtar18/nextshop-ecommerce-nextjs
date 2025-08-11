import ProductCard from '@/app/_components/ProductCard';
import { products } from '@/app/products/data';

export default function CategoryPage({ params }) {
  const { categoryName } = params;

  const filtered = products.filter(p =>
    p.category.toLowerCase().replace(/\s+/g, '') === categoryName.toLowerCase().replace(/\s+/g, '')
  );

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-3xl font-bold mt-13">Category: {categoryName}</h1>
      <div className="grid grid-cols-1 mt-10 md:grid-cols-3 gap-6">
        {filtered.map((p, index) => (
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
