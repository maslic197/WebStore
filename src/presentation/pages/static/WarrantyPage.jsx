export function WarrantyPage() {
  return (
    <div style={{ background: 'rgba(255, 255, 255, 0.82)', border: '1px solid var(--line)', borderRadius: '22px', padding: '30px', boxShadow: 'var(--shadow)' }}>
      <h1 style={{ fontFamily: 'Space Grotesk, sans-serif', fontSize: '28px', marginBottom: '20px' }}>Гарантія та сервіс</h1>
      
      <div style={{ color: 'var(--muted)', lineHeight: '1.65', display: 'flex', flexDirection: 'column', gap: '18px' }}>
        <section>
          <h2 style={{ fontSize: '20px', fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text)', margin: '0 0 8px' }}>🛡️ Офіційна гарантія</h2>
          <p style={{ margin: 0 }}>
            На всі товари, придбані в нашому інтернет-магазині, надається офіційна гарантія від виробника або сервісного центру WebStore. 
            Термін гарантії залежить від сервісної політики бренду і становить від 12 до 36 місяців (конкретний термін вказано в гарантійному талоні до товару).
          </p>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text)', margin: '0 0 8px' }}>🔄 Повернення та обмін протягом 14 днів</h2>
          <p style={{ margin: 0 }}>
            Відповідно до Закону України «Про захист прав споживачів», ви можете обміняти або повернути товар протягом 14 днів після покупки. 
            Для цього повинні бути виконані наступні умови:
          </p>
          <ul style={{ paddingLeft: '20px', marginTop: '8px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
            <li>Товар не має слідів використання (подряпин, потертостей, сколів тощо).</li>
            <li>Повністю збережено товарний вигляд, фабричні пломби, ярлики та оригінальна упаковка.</li>
            <li>Наявний повний комплект аксесуарів, документації та оригінальний гарантійний талон.</li>
          </ul>
        </section>

        <section>
          <h2 style={{ fontSize: '20px', fontFamily: 'Space Grotesk, sans-serif', color: 'var(--text)', margin: '0 0 8px' }}>🛠️ Сервісне обслуговування</h2>
          <p style={{ margin: 0 }}>
            Якщо під час експлуатації товару виникли проблеми, будь ласка, зверніться до авторизованого сервісного центру виробника (адреси вказані в гарантійній документації) або зв’яжіться з нашою сервісною службою за адресою <a href="mailto:support@webstore.ua" style={{ color: 'var(--accent-strong)', fontWeight: 'bold' }}>support@webstore.ua</a>. 
            Для звернення вам знадобиться оригінальний гарантійний талон із печаткою магазину та розрахунковий документ (чек або накладна).
          </p>
        </section>
      </div>
    </div>
  );
}
