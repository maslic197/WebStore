# WebStore — Інтернет-магазин техніки

Сучасний та простий React-магазин техніки та комплектуючих у стилі каталогу, розроблений як дипломна робота.

**Виконав:** Маслич

---

## Технологічний стек

- **Frontend:** React, Vite, React Router DOM v6, React Context (для кошика)
- **Styling:** Чистий CSS (без сторонніх UI-фреймворків)
- **Database:** Supabase (PostgreSQL)
- **Архітектура:** Clean Architecture + DDD-подібний поділ (`domain`, `application`, `infrastructure`, `presentation`)

---

## Інструкція з розгортання та запуску

### 1. Налаштування бази даних Supabase

1. Створіть новий проект у [Supabase](https://supabase.com).
2. Перейдіть до розділу **SQL Editor** у лівому меню.
3. Натисніть **New query**, скопіюйте вміст файлу [supabase_setup.sql](./supabase_setup.sql) та натисніть **Run**. 
   *Це створить таблиці `categories`, `products`, `orders`, `order_items` та заповнить їх демонстраційними даними.*
4. Налаштування **Row Level Security (RLS)**:
   Для того, щоб анонімні покупці могли переглядати товари та створювати замовлення, виконайте в SQL Editor такий скрипт налаштування політик:

```sql
-- Дозволити читання товарів та категорій всім (гостям та адмінам)
ALTER TABLE public.products ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can read products" ON public.products;
CREATE POLICY "Public can read products" ON public.products FOR SELECT USING (true);

ALTER TABLE public.categories ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Public can read categories" ON public.categories;
CREATE POLICY "Public can read categories" ON public.categories FOR SELECT USING (true);

-- Дозволити створювати та читати замовлення всім (anon та authenticated)
ALTER TABLE public.orders ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public insert to orders" ON public.orders;
CREATE POLICY "Allow public insert to orders" ON public.orders FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Public can read orders" ON public.orders;
CREATE POLICY "Public can read orders" ON public.orders FOR SELECT TO anon, authenticated USING (true);

-- Дозволити створювати та читати позиції замовлень всім
ALTER TABLE public.order_items ENABLE ROW LEVEL SECURITY;
DROP POLICY IF EXISTS "Allow public insert to order_items" ON public.order_items;
CREATE POLICY "Allow public insert to order_items" ON public.order_items FOR INSERT TO anon, authenticated WITH CHECK (true);
DROP POLICY IF EXISTS "Public can read order_items" ON public.order_items;
CREATE POLICY "Public can read order_items" ON public.order_items FOR SELECT TO anon, authenticated USING (true);
```

### 2. Налаштування клієнта

1. У корені проекту створіть файл `.env` на основі `.env.example`:
   ```env
   VITE_SUPABASE_URL=https://ваша-адреса-проекту.supabase.co
   VITE_SUPABASE_ANON_KEY=ваш-публічний-anon-ключ
   ```
2. Встановіть залежності:
   ```bash
   npm install
   ```
3. Запустіть сервер розробки:
   ```bash
   npm run dev
   ```
4. Відкрийте посилання в браузері (зазвичай `http://localhost:5173`).

---

## Структура проекту

- `src/domain` — сутності та контракти репозиторіїв (чиста бізнес-логіка додатку).
- `src/application` — юзкейси (Use Cases) для зв'язку між інтерфейсом та даними.
- `src/infrastructure` — конфігурація Supabase, репозиторії та робота з API (з вбудованим fallback-захистом на локальні дані).
- `src/presentation` — компоненти інтерфейсу, контекст кошика (`CartContext`) та сторінки (`HomePage`, `CategoryPage`, `ProductDetailPage`, `CartPage`).
- `src/shared` — глобальні стилі (`global.css`) та спільні утиліти форматування валют.