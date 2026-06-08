import { Link } from 'react-router-dom';
import { formatUAH } from '../../../shared/utils/currency.js';
import { useCart } from '../../context/CartContext.jsx';

export function ProductCard({ product }) {
  const { addToCart } = useCart();
  return (
    <article className="product-card">
      <div className="product-card__badges">
        {product.badge ? <span className="product-card__badge">{product.badge}</span> : null}
        {product.promo ? <span className="product-card__promo">{product.promo}</span> : null}
      </div>

      <Link to={`/product/${product.id}`}>
        <div 
          className={`product-card__visual ${product.imageUrl ? 'product-card__visual--has-image' : ''}`} 
          style={{ background: `linear-gradient(145deg, ${product.color || '#dbe7f5'}, #eef3f9)` }}
        >
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.title} className="product-card__image" />
          ) : (
            <span className="product-card__brand">WebStore</span>
          )}
        </div>
      </Link>

      <h3>
        <Link to={`/product/${product.id}`}>{product.title}</Link>
      </h3>

      <p className="product-card__code">
        Арт. <span>{product.code}</span>
      </p>

      <div className="product-card__price-row">
        <div>
          {product.hasDiscount ? <span className="product-card__old-price">{formatUAH(product.oldPrice)}</span> : null}
          <strong>{formatUAH(product.price)}</strong>
        </div>
        <button type="button" onClick={() => addToCart(product)}>У кошик</button>
      </div>
    </article>
  );
}