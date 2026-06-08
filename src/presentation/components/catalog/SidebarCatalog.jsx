import { Link } from 'react-router-dom';

export function SidebarCatalog({ categories }) {
  return (
    <aside className="sidebar-catalog">
      <div className="sidebar-catalog__heading">Каталог</div>
      <nav className="sidebar-catalog__list" aria-label="Категорії товарів">
        {categories.map((category) => (
          <Link key={category.id} className="sidebar-catalog__item" to={`/category/${category.id}`}>
            <span className="sidebar-catalog__icon" style={{ backgroundColor: category.accent }}>
              {category.icon}
            </span>
            <span>{category.title}</span>
            <span className="sidebar-catalog__arrow">›</span>
          </Link>
        ))}
      </nav>
    </aside>
  );
}