function DeliveryIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ width: '22px', height: '22px', flexShrink: 0 }}>
      <path d="M3 7.5h11v8H3z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M14 10h4.8L21 13v2.5h-7z" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" />
      <circle cx="7" cy="17.2" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="17" cy="17.2" r="1.6" fill="none" stroke="currentColor" strokeWidth="1.8" />
    </svg>
  );
}

function PaymentIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" style={{ width: '22px', height: '22px', flexShrink: 0 }}>
      <rect x="3.5" y="6.5" width="17" height="11" rx="2.5" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M3.5 10h17" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <path d="M7 14.5h3.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14.5 13.5h2.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function DeliveryPaymentPage() {
  return (
    <div style={{ background: 'rgba(255, 255, 255, 0.82)', border: '1px solid var(--line)', borderRadius: '22px', padding: '30px', boxShadow: 'var(--shadow)' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '28px', marginBottom: '20px' }}>Доставка і оплата</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))', gap: '30px' }}>
        <div>
          <h2 style={{ fontSize: '20px', fontFamily: 'Space Grotesk, sans-serif', borderBottom: '1px solid var(--line)', paddingBottom: '8px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <DeliveryIcon />
            <span>Способи доставки</span>
          </h2>

          <ul style={{ paddingLeft: '20px', color: 'var(--muted)', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <strong>Нова Пошта (у відділення або поштомат):</strong>
              <br />Відправка щодня о 18:00. Термін доставки по Україні — 1-2 дні. Вартість доставки згідно з тарифами перевізника.
            </li>
            <li>
              <strong>Адресна доставка кур'єром:</strong>
              <br />Здійснюється по м. Полтава з 11:00 до 20:00 з понеділка по суботу. Вартість доставки габаритного товару — 150 грн.
            </li>
            <li>
              <strong>Самовивіз з офісу:</strong>
              <br />Ви можете забрати товар безкоштовно з нашої точки видачі у м. Полтава, попередньо узгодивши наявність з менеджером.
            </li>
          </ul>
        </div>

        <div>
          <h2 style={{ fontSize: '20px', fontFamily: 'Space Grotesk, sans-serif', borderBottom: '1px solid var(--line)', paddingBottom: '8px', marginBottom: '14px', display: 'flex', alignItems: 'center', gap: '10px' }}>
            <PaymentIcon />
            <span>Способи оплати</span>
          </h2>

          <ul style={{ paddingLeft: '20px', color: 'var(--muted)', lineHeight: '1.6', display: 'flex', flexDirection: 'column', gap: '10px' }}>
            <li>
              <strong>Готівка при отриманні:</strong>
              <br />Оплата готівкою або через POS-термінал кур'єру чи у відділенні Нової Пошти (післяплата / накладений платіж).
            </li>
            <li>
              <strong>Оплата карткою на сайті:</strong>
              <br />Миттєва оплата банківською картою Visa або MasterCard через захищену платіжну систему.
            </li>
            <li>
              <strong>Безготівковий розрахунок:</strong>
              <br />Оплата за виставленим рахунком для фізичних або юридичних осіб (з ПДВ або без ПДВ). Надаються всі необхідні бухгалтерські документи.
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}
