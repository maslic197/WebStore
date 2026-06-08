import { ProductCard } from './ProductCard.jsx';

export function ProductGrid({ products }) {
  return (
    <section className="product-grid" aria-label="Рекомендовані товари">
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </section>
  );
}