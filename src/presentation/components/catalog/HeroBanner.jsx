import { Link } from 'react-router-dom';

export function HeroBanner({ banners }) {
  const primary = banners?.[0] ?? {
    eyebrow: 'WebStore',
    title: 'Сучасний магазин техніки та комплектуючих',
    text: 'Інтерфейс вже працює, а дані можна підключити через Firebase без зміни структури UI.',
  };

  return (
    <section className="hero-banner">
      <div className="hero-banner__copy">
        <span className="hero-banner__eyebrow">{primary.eyebrow}</span>
        <h1>{primary.title}</h1>
        <p>{primary.text}</p>
        <div className="hero-banner__actions">
          <a
            className="button button--primary"
            href="#catalog"
            onClick={(event) => {
              event.preventDefault();
              document.querySelector('.products-section')?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            Перейти до каталогу
          </a>
          <Link className="button button--secondary" to="/delivery-payment">
            Переглянути умови
          </Link>
        </div>
      </div>

      <div className="hero-banner__visual" aria-hidden="true">
        <div className="hero-banner__truck" />
        <div className="hero-banner__parcel" />
        <div className="hero-banner__pulse hero-banner__pulse--one" />
        <div className="hero-banner__pulse hero-banner__pulse--two" />
      </div>
    </section>
  );
}