export const mockStoreContent = {
  categories: [
    { id: 'pc-components', title: 'Комплектуючі для ПК', icon: '▣', accent: '#5f8d5b' },
    { id: 'computers', title: 'Комп’ютери', icon: '⌂', accent: '#6c8f70' },
    { id: 'software', title: 'Програмне забезпечення', icon: '▤', accent: '#879a66' },
    { id: 'smartphones', title: 'Смартфони, телефони', icon: '◉', accent: '#9b8d60' },
    { id: 'gadgets', title: 'Гаджети (Hi-Tech)', icon: '◌', accent: '#7297a8' },
    { id: 'network', title: 'Мережі та телекомунікації', icon: '◫', accent: '#618a95' },
    { id: 'servers', title: 'Сервери', icon: '▦', accent: '#7086b0' },
    { id: 'office', title: 'Офіс', icon: '▥', accent: '#90a06d' },
    { id: 'security', title: 'Охоронні системи', icon: '◬', accent: '#9a7d5e' },
  ],
  banners: [
    {
      id: 'shipping',
      eyebrow: 'Безкоштовна доставка',
      title: 'Працюємо по всій Україні з швидким відвантаженням',
      text: 'Швидкий підбір, чиста логістика і зручне замовлення через сайт або месенджери.',
    },
    {
      id: 'support',
      eyebrow: 'Підтримка',
      title: 'Допомагаємо з підбором техніки під ваш сценарій',
      text: 'Від офісної техніки до серверів, мережевих рішень і складних конфігурацій.',
    },
  ],
  featuredProducts: [
    { id: 'rnx58', title: 'Комутатор HPE Aruba 6000 48G 4SFP', price: 101078, oldPrice: 104500, code: '988825', badge: '-3%', promo: 'Доставка за 1 день', color: '#b7c2d8', categoryId: 'network' },
    { id: 'lenovo', title: 'Ноутбук Lenovo IdeaPad 5 15.3"', price: 69999, oldPrice: 72100, code: '988842', badge: 'New', promo: 'Хіт для роботи', color: '#9fb0dd', categoryId: 'computers' },
    { id: 'kingman', title: 'Генератор дизельний Kingman KM11500S', price: 75140, oldPrice: 77500, code: '998890', badge: 'New', promo: 'Надійне живлення', color: '#c9c1b3', categoryId: 'pc-components' },
    { id: 'hp-elitebook', title: 'HP EliteBook 6 G11 16"', price: 88299, oldPrice: 0, code: '989082', badge: 'HOT', promo: 'Знижка в кошику', color: '#8ea3d4', categoryId: 'computers' },
    { id: 'router', title: 'Маршрутизатор Wi-Fi 6 Pro', price: 6240, oldPrice: 6990, code: '989120', badge: '-11%', promo: 'Для дому та офісу', color: '#8db7c5', categoryId: 'network' },
    { id: 'monitor', title: 'Монітор 27" QHD UltraView', price: 11990, oldPrice: 13300, code: '989145', badge: '-10%', promo: 'Комфорт для роботи', color: '#acbca8', categoryId: 'pc-components' },
  ],
  trust: [
    { id: 'delivery', title: 'Способи доставки', text: 'Нова пошта, кур’єр, самовивіз у великих містах.' },
    { id: 'payment', title: 'Способи оплати', text: 'Онлайн, карткою, післяплата, безготівковий рахунок.' },
    { id: 'orders', title: 'Нові замовлення', text: 'Оформлення через кошик, email, Telegram, WhatsApp і Viber.' },
  ],
  stats: [
    { id: 'years', value: '3 000+', label: 'Замовлень на рік' },
    { id: 'brands', value: '200+', label: 'Брендів та лінійок' },
    { id: 'support', value: '15 хв', label: 'Середній час відповіді' },
  ],
  brands: ['AJAX', 'Kingman', 'HP', 'Lenovo', 'HPE', 'Dell'],
};