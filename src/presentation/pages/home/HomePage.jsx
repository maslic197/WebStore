import { useEffect, useState } from 'react';
import { createHomePageUseCase } from '../../../application/products/useCases/createHomePageUseCase.js';
import { SidebarCatalog } from '../../components/catalog/SidebarCatalog.jsx';
import { HeroBanner } from '../../components/catalog/HeroBanner.jsx';
import { TrustTiles } from '../../components/catalog/TrustTiles.jsx';
import { SectionTitle } from '../../components/products/SectionTitle.jsx';
import { ProductGrid } from '../../components/products/ProductGrid.jsx';

const homePageUseCase = createHomePageUseCase();

export function HomePage() {
  const [state, setState] = useState({ isLoading: true, data: null, error: null });

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const data = await homePageUseCase.execute();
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
  }, []);

  const data = state.data ?? { categories: [], banners: [], featuredProducts: [], trust: [], stats: [], brands: [] };

  return (
    <>
      {state.isLoading ? <div className="loading-state">Завантаження вітрини...</div> : null}
      {state.error ? <div className="error-state">Не вдалося завантажити дані, показано локальний fallback.</div> : null}

      <section className="hero-grid">
        <SidebarCatalog categories={data.categories} />
        <HeroBanner banners={data.banners} />
      </section>

      <TrustTiles trust={data.trust} />


      <section className="products-section">
        <SectionTitle title="Найновіші" />
        <ProductGrid products={data.featuredProducts} />
      </section>
    </>
  );
}