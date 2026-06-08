import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { createSearchUseCase } from '../../../application/products/useCases/createSearchUseCase.js';
import { SidebarCatalog } from '../../components/catalog/SidebarCatalog.jsx';
import { ProductGrid } from '../../components/products/ProductGrid.jsx';
import { formatUAH } from '../../../shared/utils/currency.js';
import PriceRangeSlider from '../../components/controls/PriceRangeSlider.jsx';

const searchUseCase = createSearchUseCase();

export function SearchPage() {
  const [searchParams] = useSearchParams();
  const query = searchParams.get('q') || '';
  const [state, setState] = useState({ isLoading: true, data: null, error: null });
  const [selectedBrand, setSelectedBrand] = useState('all');
  const [sortBy, setSortBy] = useState('price-asc');
  const [priceRange, setPriceRange] = useState({ min: 0, max: 0 });

  useEffect(() => {
    let cancelled = false;
    setState({ isLoading: true, data: null, error: null });

    async function load() {
      try {
        const data = await searchUseCase.execute(query);
        if (!cancelled) {
          setState({ isLoading: false, data, error: null });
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
  }, [query]);

  useEffect(() => {
    setSelectedBrand('all');
  }, [query]);


  const { products = [], categories = [] } = state.data ?? {};

  const priceBounds = useMemo(() => {
    if (products.length === 0) return { min: 0, max: 0 };
    const p = products.map((x) => x.price);
    return { min: Math.min(...p), max: Math.max(...p) };
  }, [products]);

  useEffect(() => {
    if (products.length > 0) {
      setPriceRange({ min: priceBounds.min, max: priceBounds.max });
    }
  }, [priceBounds.max, priceBounds.min, products.length]);

  const sliderStep = useMemo(() => {
    const range = Math.max(1, priceBounds.max - priceBounds.min);
    if (range <= 1000) return 1;
    if (range <= 10000) return 10;
    return 100;
  }, [priceBounds.max, priceBounds.min]);

  const brands = useMemo(() => ['all', ...new Set(products.map((product) => product.title.split(' ')[0]).filter(Boolean))], [products]);

  const filteredProducts = useMemo(() => (products || []).filter((product) => {
    const productBrand = product.title.split(' ')[0];
    if (selectedBrand !== 'all' && productBrand !== selectedBrand) return false;
    if (product.price < priceRange.min) return false;
    if (product.price > priceRange.max) return false;
    return true;
  }), [priceRange.max, priceRange.min, products, selectedBrand]);

  const hasActiveFilters = selectedBrand !== 'all' || priceRange.min !== priceBounds.min || priceRange.max !== priceBounds.max;

  const sortedProducts = useMemo(() => {
    const arr = [...filteredProducts];
    if (sortBy === 'price-asc') return arr.sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return arr.sort((a, b) => b.price - a.price);
    return arr;
  }, [filteredProducts, sortBy]);

  return (
    <div className="hero-grid">
      <SidebarCatalog categories={categories} />

      <section className="products-section">

        <div className="category-toolbar">
          <div className="category-toolbar__heading">
            <span className="search-results-header__eyebrow">Результати пошуку</span>
            <h1 className="search-results-header__title">Запит: «{query}»</h1>
          </div>

          <div className="category-toolbar__filters search-filters">
            <label className="search-filters__field">
              <span>Бренд</span>
              <select value={selectedBrand} onChange={(e) => setSelectedBrand(e.target.value)}>
                {brands.map((brand) => (
                  <option key={brand} value={brand}>
                    {brand === 'all' ? 'Всі бренди' : brand}
                  </option>
                ))}
              </select>
            </label>

            <label className="search-filters__field search-filters__field--range">
              <span>Діапазон ціни</span>
              <div className="price-range">
                <div className="price-range__values">
                  <strong>{formatUAH(priceRange.min)}</strong>
                  <strong>{formatUAH(priceRange.max)}</strong>
                </div>

                <PriceRangeSlider
                  min={priceBounds.min}
                  max={priceBounds.max}
                  step={sliderStep}
                  value={priceRange}
                  onChange={(next) => setPriceRange(next)}
                />
              </div>
            </label>

            <label className="search-filters__field">
              <span>Сортування</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="price-asc">Від дешевих до дорогих</option>
                <option value="price-desc">Від дорогих до дешевих</option>
              </select>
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

        <div className="search-results-meta">
          <span>Знайдено: {filteredProducts.length}</span>
          {hasActiveFilters ? <span>Фільтри застосовано</span> : null}
        </div>

        {filteredProducts.length > 0 ? (
          <ProductGrid products={filteredProducts} />
        ) : (
          <div style={{ textAlign: 'center', padding: '50px 20px', color: 'var(--muted)' }}>
            <span style={{ fontSize: '32px' }}>🔍</span>
            <h3 style={{ margin: '14px 0 4px', color: 'var(--text)', fontFamily: 'Space Grotesk, sans-serif' }}>
              Нічого не знайдено
            </h3>
            <p style={{ margin: 0 }}>Спробуйте змінити запит або фільтри.</p>
          </div>
        )}
      </section>
    </div>
  );
}
