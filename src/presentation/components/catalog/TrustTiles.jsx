function DeliveryIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M3 7.5h11v8H3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14 10h4.8L21 13v2.5h-7z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="7" cy="17.2" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="17.2" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PaymentIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <rect x="3.5" y="6.5" width="17" height="11" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.5 10h17" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 14.5h3.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14.5 13.5h2.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function OrdersIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M5 4.5h2.2l1.1 11.2h9.8l1-6.3H8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" strokeLinecap="round" />
      <circle cx="10.1" cy="19" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17.2" cy="19" r="1.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M15 7.2h4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M17 5.2v4" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

function getTrustIcon(id) {
  if (id === 'delivery') return <DeliveryIcon />;
  if (id === 'payment') return <PaymentIcon />;
  return <OrdersIcon />;
}

export function TrustTiles({ trust }) {
  return (
    <section id="trust" className="trust-tiles">
      {trust.map((item) => (
        <article key={item.id} className="trust-tiles__item">
          <div className="trust-tiles__icon" aria-hidden="true">
            {getTrustIcon(item.id)}
          </div>
          <h3>{item.title}</h3>
          <p>{item.text}</p>
        </article>
      ))}
    </section>
  );
}