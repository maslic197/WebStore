import { Link } from 'react-router-dom';

export function TopBar() {
  const links = [
    { label: 'Контакти', path: '/contacts' },
    { label: 'Доставка і оплата', path: '/delivery-payment' },
    { label: 'Гарантія та сервіс', path: '/warranty' }
  ];

  return (
    <div className="top-bar">
      <div className="top-bar__links">
        {links.map((link) => (
          <Link key={link.path} to={link.path}>
            {link.label}
          </Link>
        ))}
      </div>
    </div>
  );
}