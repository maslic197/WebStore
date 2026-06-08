import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { createProductDetailsUseCase } from '../../../application/products/useCases/createProductDetailsUseCase.js';
import { formatUAH } from '../../../shared/utils/currency.js';
import { useCart } from '../../context/CartContext.jsx';

const productDetailsUseCase = createProductDetailsUseCase();

export function ProductDetailPage() {
  const { id: productId } = useParams();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [state, setState] = useState({ isLoading: true, product: null, error: null });

  useEffect(() => {
    let cancelled = false;
    setState({ isLoading: true, product: null, error: null });

    async function load() {
      try {
        const product = await productDetailsUseCase.execute(productId);
        if (!cancelled) {
          if (product) {
            setState({ isLoading: false, product, error: null });
          } else {
            setState({ isLoading: false, product: null, error: new Error('Товар не знайдено') });
          }
        }
      } catch (error) {
        if (!cancelled) {
          setState({ isLoading: false, product: null, error });
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [productId]);

  if (state.isLoading) {
    return <div className="loading-state">Завантаження деталей товару...</div>;
  }

  if (state.error || !state.product) {
    return (
      <div className="error-state" style={{ display: 'flex', flexDirection: 'column', gap: '14px', alignItems: 'flex-start' }}>
        <span>Не вдалося завантажити деталі товару.</span>
        <button 
          onClick={() => navigate(-1)} 
          style={{ padding: '6px 12px', border: '1px solid #7a4c2d', borderRadius: '8px', background: 'transparent', cursor: 'pointer' }}
        >
           повернутися назад
        </button>
      </div>
    );
  }

  const { product } = state;

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
      {/* Навігація назад */}
      <div>
        <button 
          onClick={() => navigate(-1)}
          style={{ border: 0, background: 'transparent', display: 'flex', alignItems: 'center', gap: '6px', cursor: 'pointer', fontSize: '14px', fontWeight: 600, color: 'var(--muted)' }}
        >
          ← Назад до каталогу
        </button>
      </div>

      <article className="product-detail">
        {/* Ліва колонка - Фото */}
        <div 
          className="product-detail__gallery" 
          style={{ background: `linear-gradient(145deg, ${product.color || '#dbe7f5'}, #eef3f9)` }}
        >
          {product.imageUrl ? (
            <img src={product.imageUrl} alt={product.title} className="product-detail__image" />
          ) : (
            <span style={{ fontSize: '24px', fontWeight: 800, color: 'rgba(37, 41, 33, 0.4)', fontFamily: 'Space Grotesk, sans-serif' }}>
              WebStore
            </span>
          )}
        </div>

        {/* Права колонка - Опис цін та покупка */}
        <div className="product-detail__info">
          <div className="product-detail__meta">
            {product.badge ? (
              <span className="product-card__badge" style={{ padding: '4px 10px' }}>{product.badge}</span>
            ) : null}
            {product.promo ? (
              <span className="product-card__promo" style={{ padding: '4px 10px' }}>{product.promo}</span>
            ) : null}
            <span className="product-detail__code">
              Арт. <span>{product.code}</span>
            </span>
          </div>

          <h1 style={{ margin: 0, fontFamily: 'Space Grotesk, sans-serif', fontSize: '28px', lineHeight: 1.25 }}>
            {product.title}
          </h1>

          <div style={{ fontSize: '14px', color: 'var(--accent-strong)', fontWeight: 700 }}>
            ● В наявності (господарський склад)
          </div>

          <div className="product-detail__price-box">
            <div style={{ display: 'grid', gap: '2px' }}>
              {product.hasDiscount ? (
                <span className="product-card__old-price" style={{ fontSize: '14px' }}>
                  {formatUAH(product.oldPrice)}
                </span>
              ) : null}
              <strong>{formatUAH(product.price)}</strong>
            </div>

            <button className="product-detail__buy-btn" type="button" onClick={() => addToCart(product)}>
              Купити
            </button>
          </div>
        </div>

        {/* Опис товару */}
        {product.description && (
          <section className="product-detail__description">
            <h3>Опис товару</h3>
            <p>{product.description}</p>
          </section>
        )}

        {/* Характеристики товару */}
        {product.specifications && Object.keys(product.specifications).length > 0 && (
          <section className="specs-section">
            <h3>Технічні характеристики</h3>
            <table className="specs-table">
              <tbody>
                {Object.entries(product.specifications).map(([key, value]) => (
                  <tr key={key}>
                    <td className="specs-table__label">{key}</td>
                    <td className="specs-table__value">{value}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
        )}
      </article>
    </div>
  );
}
