import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'react-router-dom';
import { createCategoryPageUseCase } from '../../../application/products/useCases/createCategoryPageUseCase.js';
import { SidebarCatalog } from '../../components/catalog/SidebarCatalog.jsx';
import { ProductGrid } from '../../components/products/ProductGrid.jsx';
import { formatUAH } from '../../../shared/utils/currency.js';
import PriceRangeSlider from '../../components/controls/PriceRangeSlider.jsx';

const categoryPageUseCase = createCategoryPageUseCase();

export function CategoryPage() {
  const { id: categoryId } = useParams();
  const [state, setState] = useState({ isLoading: true, data: null, error: null });
  const [sortBy, setSortBy] = useState('price-asc');
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });

  useEffect(() => {
    let cancelled = false;
    setState({ isLoading: true, data: null, error: null });

    async function load() {
      try {
        const data = await categoryPageUseCase.execute(categoryId);
        if (!cancelled) {
          setState({ isLoading: false, data, error: null });
          setSelectedBrand('all');
        }
      } catch (error) {
        if (!cancelled) {
          setState({ isLoading: false, data: null, error });
        }
      }
    }

    load();

    return () => {
      cancelled = true;
    };
  }, [categoryId]);

  const { category, categories, products } = state.data ?? {};

  const priceBounds = useMemo(() => {
    if (!products || products.length === 0) {
      return { min: 0, max: 0 };
    }

    const prices = products.map((product) => product.price);
    return {
      min: Math.min(...prices),
      max: Math.max(...prices),
    };
  }, [products]);

  useEffect(() => {
    if (products && products.length > 0) {
      setPriceRange({ min: priceBounds.min, max: priceBounds.max });
    }
  }, [priceBounds.max, priceBounds.min, products]);

  const sliderStep = useMemo(() => {
    // choose a reasonable step based on the range size to keep the slider usable
    const range = Math.max(1, priceBounds.max - priceBounds.min);
    if (range <= 1000) return 1;
    if (range <= 10000) return 10;
    return 100;
  }, [priceBounds.max, priceBounds.min]);

  const brands = ['all', ...new Set((products || []).map((p) => p.title.split(' ')[0]))];

  const filteredProducts = useMemo(() => (products || []).filter((p) => {
    const productBrand = p.title.split(' ')[0];

    if (selectedBrand !== 'all' && productBrand !== selectedBrand) {
      return false;
    }

    if (p.price < priceRange.min) {
      return false;
    }

    if (p.price > priceRange.max) {
      return false;
    }

    return true;
  }), [priceRange.max, priceRange.min, products, selectedBrand]);

  const hasActiveFilters =
    selectedBrand !== 'all' ||
    priceRange.min !== priceBounds.min ||
    priceRange.max !== priceBounds.max;

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-asc') {
      return a.price - b.price;
    } else if (sortBy === 'price-desc') {
      return b.price - a.price;
    }
    return 0;
  });

  if (state.isLoading) {
    return <div className="loading-state">Завантаження категорії...</div>;
  }

  if (state.error || !state.data?.category) {
    return <div className="error-state">Не вдалося завантажити категорію.</div>;
  }

  return (
    <div className="hero-grid">
      <SidebarCatalog categories={categories} />

      <section className="products-section">
        <div className="category-toolbar">
          <div className="category-toolbar__heading">
            <span style={{ fontSize: '13px', color: 'var(--muted)', fontWeight: 800, textTransform: 'uppercase', letterSpacing: '0.06em' }}>Каталог товарів</span>
            <h1 style={{ margin: '4px 0 0', fontFamily: 'Space Grotesk, sans-serif', fontSize: '28px' }}>
              <span style={{ marginRight: '8px', color: category.accent }}>{category.icon}</span>
              {category.title}
            </h1>
          </div>
          <div className="category-toolbar__filters search-filters">
            <label className="search-filters__field">
              <span>Бренд</span>
              <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                {brands.map((b) => (
                  <option key={b} value={b}>
                    {b === 'all' ? 'Всі бренди' : b}
                  </option>
                ))}
              </select>
            </label>

            <label className="search-filters__field search-filters__field--sort">
              <span>Сортування</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="price-asc">Від дешевих до дорогих</option>
                <option value="price-desc">Від дорогих до дешевих</option>
              </select>
            </label>

            <label className="search-filters__field search-filters__field--range">
              <span>Діапазон ціни</span>
              <div className="price-range">
                <div className="price-range__values">
                  <strong>{formatUAH(priceRange.min)}</strong>
                  <strong>{formatUAH(priceRange.max)}</strong>
                </div>

                <div>
                  <PriceRangeSlider
                    min={priceBounds.min}
                    max={priceBounds.max}
                    step={sliderStep}
                    value={priceRange}
                    onChange={(next) => setPriceRange(next)}
                  />
                </div>
              </div>
            </label>

            {hasActiveFilters ? (
              <button
                type="button"
                className="search-filters__reset"
                onClick={() => {
                  setSelectedBrand('all');
                  setPriceRange({ min: priceBounds.min, max: priceBounds.max });
                  setSortBy('price-asc');
                }}
              >
                Скинути
              </button>
            ) : null}
          </div>
        </div>

        {sortedProducts.length > 0 ? (
          <ProductGrid products={sortedProducts} />
        ) : (
          <div style={{ textAlign: 'center', padding: '40px 20px', color: 'var(--muted)' }}>
            Немає товарів, що відповідають обраним критеріям.
          </div>
        )}
      </section>
    </div>
  );
}
