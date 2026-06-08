import { useEffect } from 'react';
import { Outlet } from 'react-router-dom';
import { TopBar } from './TopBar.jsx';
import { Header } from './Header.jsx';
import { useCart } from '../../context/CartContext.jsx';

function CartToast() {
  const { cartNotification, setCartNotification } = useCart();

  useEffect(() => {
    if (!cartNotification) {
      return undefined;
    }

    const timer = window.setTimeout(() => {
      setCartNotification(null);
    }, 2200);

    return () => window.clearTimeout(timer);
  }, [cartNotification, setCartNotification]);

  if (!cartNotification) {
    return null;
  }

  return (
    <div className="cart-toast" role="status" aria-live="polite">
      <span className="cart-toast__icon" aria-hidden="true">✓</span>
      <div>
        <strong>Товар додано в кошик</strong>
        <p>{cartNotification.title}</p>
      </div>
    </div>
  );
}

export function MainLayout() {
  return (
    <div className="page-shell">
      <TopBar />
      <main className="page-shell__main">
        <Header />
        <CartToast />
        <Outlet />
      </main>
      <footer className="footer" style={{ marginTop: '48px', borderTop: '1px solid var(--line)', paddingTop: '20px', textAlign: 'center', fontSize: '13px', color: 'var(--muted)' }}>
        <p>© {new Date().getFullYear()} WebStore. Всі права захищені.</p>
        <p style={{ fontWeight: 600, color: 'var(--text)', marginTop: '6px' }}>Дипломна робота. Роботу виконав: О. Маслич</p>
      </footer>
    </div>
  );
}
