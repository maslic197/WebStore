import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { createSearchUseCase } from '../../../application/products/useCases/createSearchUseCase.js';
import { formatUAH } from '../../../shared/utils/currency.js';

const searchUseCase = createSearchUseCase();

function LogoMark() {
  return (
    <svg className="logo__icon" viewBox="0 0 64 64" role="img" aria-hidden="true">
      <rect x="12" y="14" width="40" height="28" rx="4" />
      <rect x="18" y="20" width="24" height="14" rx="2.5" />
      <rect x="22" y="45" width="20" height="3" rx="1.5" />
      <rect x="16" y="50" width="32" height="4" rx="2" />
      <path d="M52 20h4v10h-4z" />
      <path d="M53.5 32c1.4 0 2.5 1.1 2.5 2.5S54.9 37 53.5 37 51 35.9 51 34.5 52.1 32 53.5 32Z" />
      <path d="M24 24h10" />
    </svg>
  );
}

export function Header() {
  const { cartItemsCount } = useCart();
  const [searchValue, setSearchValue] = useState('');
  const [suggestions, setSuggestions] = useState([]);
  const [isSearching, setIsSearching] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const navigate = useNavigate();

  const trimmedSearchValue = useMemo(() => searchValue.trim(), [searchValue]);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    if (trimmedSearchValue) {
      navigate(`/search?q=${encodeURIComponent(trimmedSearchValue)}`);
      setIsDropdownOpen(false);
    }
  };

  useEffect(() => {
    let cancelled = false;

    if (trimmedSearchValue.length < 2) {
      setSuggestions([]);
      setIsSearching(false);
      setIsDropdownOpen(false);
      return undefined;
    }

    setIsSearching(true);

    const timeoutId = window.setTimeout(async () => {
      try {
        const data = await searchUseCase.execute(trimmedSearchValue);
        if (cancelled) {
          return;
        }

        setSuggestions((data?.products || []).slice(0, 5));
        setIsDropdownOpen(true);
      } catch {
        if (!cancelled) {
          setSuggestions([]);
        }
      } finally {
        if (!cancelled) {
          setIsSearching(false);
        }
      }
    }, 250);

    return () => {
      cancelled = true;
      window.clearTimeout(timeoutId);
    };
  }, [trimmedSearchValue]);

  const showDropdown = isDropdownOpen && trimmedSearchValue.length >= 2;

  return (
    <header className="header">
      <Link className="logo" to="/" aria-label="WebStore - магазин техніки">
        <span className="logo__mark" aria-hidden="true">
          <LogoMark />
        </span>
        <span className="logo__text">
          Web<span>Store</span>
        </span>
      </Link>

      <div className="header__contacts">
        <a href="tel:+380445001005">+0 (44) 500-1-005</a>
        <a href="mailto:sales@webstore.ua">sales@webstore.ua</a>
      </div>

      <div className="search-wrap">
        <form className="search" role="search" onSubmit={handleSearchSubmit}>
          <input
            type="search"
            placeholder="Пошук товарів за назвою або кодом..."
            aria-label="Пошук товарів"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onFocus={() => {
              if (trimmedSearchValue.length >= 2 && suggestions.length > 0) {
                setIsDropdownOpen(true);
              }
            }}
            onBlur={() => {
              window.setTimeout(() => setIsDropdownOpen(false), 120);
            }}
          />
          <button type="submit">⌕</button>
        </form>

        {showDropdown ? (
          <div className="search-dropdown" role="listbox" aria-label="Підказки пошуку">
            {isSearching ? <div className="search-dropdown__status">Шукаємо...</div> : null}

            {!isSearching && suggestions.length === 0 ? (
              <div className="search-dropdown__status">Нічого не знайдено</div>
            ) : null}

            {suggestions.map((product) => (
              <button
                key={product.id}
                type="button"
                className="search-dropdown__item"
                onMouseDown={(event) => {
                  event.preventDefault();
                  navigate(`/product/${product.id}`);
                  setIsDropdownOpen(false);
                }}
              >
                <span className="search-dropdown__thumb" aria-hidden="true">
                  {product.imageUrl ? (
                    <img src={product.imageUrl} alt="" />
                  ) : (
                    <span>{product.title.slice(0, 1).toUpperCase()}</span>
                  )}
                </span>
                <span className="search-dropdown__body">
                  <strong>{product.title}</strong>
                  <span>Арт. {product.code}</span>
                </span>
                <span className="search-dropdown__price">{formatUAH(product.price)}</span>
              </button>
            ))}

            {!isSearching && suggestions.length > 0 ? (
              <button
                type="button"
                className="search-dropdown__more"
                onMouseDown={(event) => {
                  event.preventDefault();
                  navigate(`/search?q=${encodeURIComponent(trimmedSearchValue)}`);
                  setIsDropdownOpen(false);
                }}
              >
                Показати всі результати
              </button>
            ) : null}
          </div>
        ) : null}
      </div>

      <Link className="cart-button" to="/cart">
        <span className="cart-button__icon">🛒</span>
        <span>
          <strong>Кошик</strong>
          <small>{cartItemsCount} {cartItemsCount === 1 ? 'товар' : cartItemsCount >= 2 && cartItemsCount <= 4 ? 'товари' : 'товарів'}</small>
        </span>
      </Link>
    </header>
  );
}