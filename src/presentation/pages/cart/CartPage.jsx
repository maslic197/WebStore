import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext.jsx';
import { createOrderUseCase } from '../../../application/orders/useCases/createOrderUseCase.js';
import { formatUAH } from '../../../shared/utils/currency.js';

const orderUseCase = createOrderUseCase();

function CheckoutIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ width: '22px', height: '22px', flexShrink: 0 }}>
      <path d="M5 4.5h2.2l1.1 11.2h9.8l1-6.3H8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="10.1" cy="19" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="19" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function SuccessIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ width: '52px', height: '52px', flexShrink: 0 }}>
      <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M8.2 12.3l2.4 2.4 5.3-5.4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EmptyCartIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ width: '54px', height: '54px', flexShrink: 0 }}>
      <path d="M3.5 5.5h2l1.7 9.2h10.5l1.6-6.4H7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <path d="M9.2 10.2h6.7" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M10.2 15.4h4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx="10.1" cy="19" r="1.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="19" r="1.4" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

export function CartPage() {
  const { cartItems, updateQuantity, removeFromCart, cartTotal, clearCart } = useCart();
  const [formData, setFormData] = useState({
    customerName: '',
    customerPhone: '',
    customerEmail: '',
    deliveryMethod: 'Нова Пошта',
    deliveryAddress: '',
    paymentMethod: 'Готівка при отриманні',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderResult, setOrderResult] = useState(null); // { success: boolean, orderId: number }

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (cartItems.length === 0) return;

    setIsSubmitting(true);

    try {
      const orderData = {
        customerName: formData.customerName,
        customerPhone: formData.customerPhone,
        customerEmail: formData.customerEmail,
        deliveryMethod: formData.deliveryMethod,
        deliveryAddress: formData.deliveryAddress,
        paymentMethod: formData.paymentMethod,
        totalAmount: cartTotal,
      };

      const result = await orderUseCase.execute(orderData, cartItems);
      if (result.success) {
        setOrderResult(result);
        clearCart();
      }
    } catch (error) {
      alert('Помилка при оформленні замовлення. Спробуйте ще раз.');
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  // Якщо замовлення успішно створено
  if (orderResult) {
    return (
      <div className="order-success">
        <span className="order-success__icon" aria-hidden="true">
          <SuccessIcon />
        </span>
        <h2>Дякуємо за замовлення!</h2>
        <p>
          Ваше замовлення успішно оформлено під номером <strong>#{orderResult.orderId}</strong>.
          <br />
          Наш менеджер зв’яжеться з вами за вказаним телефоном протягом 15 хвилин для підтвердження.
        </p>
        <Link to="/" className="button button--primary" style={{ marginTop: '10px' }}>
          Повернутися на головну сторінку
        </Link>
      </div>
    );
  }

  // Якщо кошик порожній
  if (cartItems.length === 0) {
    return (
      <div style={{ textAlign: 'center', padding: '60px 20px', background: 'rgba(255, 255, 255, 0.82)', border: '1px solid var(--line)', borderRadius: '24px', boxShadow: 'var(--shadow)' }}>
        <span style={{ display: 'inline-flex', color: 'var(--accent-strong)' }} aria-hidden="true">
          <EmptyCartIcon />
        </span>
        <h2 style={{ fontFamily: 'Space Grotesk, sans-serif', margin: '14px 0 6px' }}>Ваш кошик порожній</h2>
        <p style={{ color: 'var(--muted)', margin: '0 0 20px' }}>Виберіть необхідні товари в нашому каталозі техніки та повертайтеся.</p>
        <Link to="/" className="button button--primary">
          Перейти до покупок
        </Link>
      </div>
    );
  }

  return (
    <div className="cart-page">
      {/* Ліва частина - список обраних товарів */}
      <section className="cart-items-container">
        <h2 style={{ margin: '0 0 16px', fontFamily: 'Space Grotesk, sans-serif', fontSize: '22px' }}>Обрані товари</h2>

        <div className="cart-items-list">
          {cartItems.map((item) => (
            <article key={item.product.id} className="cart-item">
              {/* Фото товару */}
              <div
                className="cart-item__visual"
                style={{ background: `linear-gradient(145deg, ${item.product.color || '#dbe7f5'}, #eef3f9)` }}
              >
                {item.product.imageUrl ? (
                  <img src={item.product.imageUrl} alt={item.product.title} className="cart-item__image" />
                ) : (
                  <span style={{ fontSize: '10px', fontWeight: 800, color: 'rgba(37, 41, 33, 0.3)', fontFamily: 'Space Grotesk, sans-serif', zIndex: 1 }}>
                    WS
                  </span>
                )}
              </div>

              {/* Деталі товару */}
              <div className="cart-item__info">
                <h3 className="cart-item__title">
                  <Link to={`/product/${item.product.id}`}>{item.product.title}</Link>
                </h3>
                <span className="cart-item__code">Арт. {item.product.code}</span>
              </div>

              {/* Дії: кількість, ціна, видалення */}
              <div className="cart-item__actions">
                <div className="cart-item__quantity">
                  <button
                    type="button"
                    className="cart-item__quantity-btn"
                    onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                  >
                    -
                  </button>
                  <span className="cart-item__quantity-value">{item.quantity}</span>
                  <button
                    type="button"
                    className="cart-item__quantity-btn"
                    onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                  >
                    +
                  </button>
                </div>

                <div className="cart-item__price">
                  {formatUAH(item.product.price * item.quantity)}
                </div>

                <button
                  type="button"
                  className="cart-item__remove-btn"
                  onClick={() => removeFromCart(item.product.id)}
                  title="Видалити з кошика"
                >
                  ✕
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Права частина - форма замовлення */}
      <form onSubmit={handleSubmit} className="checkout-form">
        <h3 style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <CheckoutIcon />
          <span>Оформлення замовлення</span>
        </h3>

        <div className="form-group">
          <label htmlFor="customerName">Ваше ПІБ *</label>
          <input
            type="text"
            id="customerName"
            name="customerName"
            required
            value={formData.customerName}
            onChange={handleInputChange}
            placeholder="Іванов Іван Іванович"
          />
        </div>

        <div className="form-group">
          <label htmlFor="customerPhone">Номер телефону *</label>
          <input
            type="tel"
            id="customerPhone"
            name="customerPhone"
            required
            value={formData.customerPhone}
            onChange={handleInputChange}
            placeholder="+38 (099) 123-45-67"
          />
        </div>

        <div className="form-group">
          <label htmlFor="customerEmail">Електронна пошта</label>
          <input
            type="email"
            id="customerEmail"
            name="customerEmail"
            value={formData.customerEmail}
            onChange={handleInputChange}
            placeholder="example@mail.com"
          />
        </div>

        <div className="form-group">
          <label htmlFor="deliveryMethod">Спосіб доставки *</label>
          <select
            id="deliveryMethod"
            name="deliveryMethod"
            value={formData.deliveryMethod}
            onChange={handleInputChange}
          >
            <option value="Нова Пошта">Нова Пошта (у відділення)</option>
            <option value="Адресна доставка кур'єром">Адресна доставка кур'єром</option>
            <option value="Самовивіз з офісу">Самовивіз з магазину</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="deliveryAddress">Адреса доставки / Номер відділення *</label>
          <textarea
            id="deliveryAddress"
            name="deliveryAddress"
            required={formData.deliveryMethod !== 'Самовивіз з офісу'}
            value={formData.deliveryAddress}
            onChange={handleInputChange}
            placeholder={formData.deliveryMethod === 'Самовивіз з офісу' ? 'Залиште це поле порожнім' : 'м. Київ, відділення №12'}
            rows={2}
          />
        </div>

        <div className="form-group">
          <label htmlFor="paymentMethod">Спосіб оплати *</label>
          <select
            id="paymentMethod"
            name="paymentMethod"
            value={formData.paymentMethod}
            onChange={handleInputChange}
          >
            <option value="Готівка при отриманні">Готівка при отриманні (післяплата)</option>
            <option value="Оплата карткою на сайті">Оплата картою Visa/MasterCard</option>
            <option value="Безготівковий розрахунок">Безготівковий розрахунок (ФОП/ТОВ)</option>
          </select>
        </div>

        {/* Підсумок вартості */}
        <div className="checkout-summary">
          <div className="checkout-summary__row">
            <span>Кількість товарів:</span>
            <span>{cartItems.reduce((acc, item) => acc + item.quantity, 0)} шт.</span>
          </div>
          <div className="checkout-summary__row">
            <span>Доставка:</span>
            <span>За тарифами перевізника</span>
          </div>
          <div className="checkout-summary__row checkout-summary__total">
            <span>Разом до сплати:</span>
            <span>{formatUAH(cartTotal)}</span>
          </div>
        </div>

        <button
          type="submit"
          className="checkout-submit-btn"
          disabled={isSubmitting || cartItems.length === 0}
        >
          {isSubmitting ? 'Оформлення...' : 'Підтвердити замовлення'}
        </button>
      </form>
    </div>
  );
}
