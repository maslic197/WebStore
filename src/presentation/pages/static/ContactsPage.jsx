export function ContactsPage() {
  return (
    <div style={{ background: 'rgba(255, 255, 255, 0.82)', border: '1px solid var(--line)', borderRadius: '22px', padding: '30px', boxShadow: 'var(--shadow)' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '28px', marginBottom: '20px' }}>Контакти</h1>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '24px' }}>
        <div>
          <h3 style={{ margin: '0 0 10px', fontSize: '18px' }}>📞 Телефони гарячої лінії</h3>
          <p style={{ margin: '4px 0', color: 'var(--muted)' }}>+38 (067) 500-1-005 (Київстар)</p>
          <p style={{ margin: '4px 0', color: 'var(--muted)' }}>+38 (050) 500-1-005 (Vodafone)</p>
        </div>

        <div>
          <h3 style={{ margin: '0 0 10px', fontSize: '18px' }}>✉️ Електронна пошта</h3>
          <p style={{ margin: '4px 0', color: 'var(--muted)' }}>sales@webstore.ua — Відділ продажу</p>
          <p style={{ margin: '4px 0', color: 'var(--muted)' }}>support@webstore.ua — Сервісний центр</p>
          <p style={{ margin: '4px 0', color: 'var(--muted)' }}>info@webstore.ua — Загальні питання</p>
        </div>

        <div>
          <h3 style={{ margin: '0 0 10px', fontSize: '18px' }}>📍 Адреса та графік роботи</h3>
          <p style={{ margin: '4px 0', color: 'var(--muted)' }}>м. Полтава, вулиця Юліана Матвійчука, 83а (Самовивіз за попереднім замовленням)</p>
          <p style={{ margin: '4px 0', color: 'var(--muted)', fontWeight: 'bold', marginTop: '10px' }}>Графік роботи:</p>
          <p style={{ margin: '2px 0', color: 'var(--muted)' }}>Пн - Пт: 09:00 - 19:00</p>
          <p style={{ margin: '2px 0', color: 'var(--muted)' }}>Сб: 10:00 - 16:00</p>
          <p style={{ margin: '2px 0', color: 'var(--muted)' }}>Нд: Вихідний</p>
        </div>
      </div>
    </div>
  );
}
