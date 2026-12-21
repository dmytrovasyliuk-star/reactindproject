# NovaStore — Інтернет-магазин на React (Рівень C)

Навчальний вебзастосунок інтернет-магазину, розроблений на **Vite + React 19 + TypeScript** з використанням публічного REST API [DummyJSON](https://dummyjson.com/docs).

**Заявлений рівень:** **C** (включає всі вимоги рівнів E, D та C).  
**Адреса на Vercel:** `https://<your-project>.vercel.app/` _(додайте посилання після деплою на Vercel)_

---

## Можливості застосунку

- **Каталог товарів (`/`)**: перегляд списку товарів, пошук за назвою (керована форма) та фільтрація за категоріями.
- **Сторінка деталей товару (`/products/:id`)**: детальна інформація про товар, ціна, знижка, рейтинг, наявність на складі, вибір кількості та додавання до кошика.
- **Кошик та оформлення замовлення (`/cart`)**: зміна кількості товарів, видалення позицій, автоматичне збереження кошика в `localStorage`, підрахунок суми та валідована форма оформлення замовлення (`React Hook Form` + `Zod`), яка надсилає `POST /carts/add` до DummyJSON API.
- **Сторінка 404 (`*`)**: коректна обробка неіснуючих маршрутів + `vercel.json` rewrite для прямого переходу за внутрішніми URL.

---

## Локальний запуск

```bash
# 1. Встановлення залежностей
npm install

# 2. (Опціонально) Налаштування змінних оточення
cp .env.example .env

# 3. Запуск у режимі розробки
npm run dev

# 4. Перевірка лінтера та форматування
npm run lint
npm run format:check

# 5. Збірка для продакшену (включає перевірку типів TypeScript)
npm run build
```

---

## Дерево компонентів (Рівень E)

```mermaid
flowchart TD
  App --> CartProvider
  CartProvider --> Layout
  Layout --> Header
  Layout --> CatalogPage
  Layout --> ProductDetailPage
  Layout --> CartPage
  Layout --> NotFoundPage
  Layout --> Footer

  CatalogPage --> SearchFilterBar
  CatalogPage --> StatusMessage
  CatalogPage --> ProductCard["ProductCard × N"]

  ProductDetailPage --> StatusMessage
  CartPage --> StatusMessage
  CartPage --> CheckoutForm
```

---

## Діаграма потоку даних (Рівень C)

```mermaid
flowchart TD
  API["DummyJSON REST API<br/>(products, categories, POST /carts/add)"]
  Hook["useAsyncFetch (AbortController, retry)"]
  Ctx[("CartContext + cartReducer<br/>(items, lastOrder, localStorage)")]

  API -- "GET /products, /categories" --> Hook
  Hook -- "data, isLoading, error, retry" --> CatalogPage
  Hook -- "product, isLoading, error, retry" --> ProductDetailPage

  Ctx -- "totalItems (бейдж)" --> Header
  Ctx -- "items (кількість)" --> ProductCard
  Ctx -- "items, subtotal, lastOrder" --> CartPage

  ProductCard -- "addItem()" --> Ctx
  ProductDetailPage -- "addItem(product, qty)" --> Ctx
  CartPage -- "updateQuantity() / removeItem()" --> Ctx
  CheckoutForm -- "POST /carts/add" --> API
  CheckoutForm -- "setLastOrder() / clearCart()" --> Ctx
```

---

## Доступність (Accessibility) та перевірка axe DevTools (Рівень C)

У застосунку реалізовано:

- Семантичні орієнтири (`<header>`, `<nav>`, `<main id="main-content">`, `<footer>`) та skip-link «Перейти до основного вмісту».
- Послідовну ієрархію заголовків (`h1` → `h2` → `h3`) на всіх маршрутах.
- Прив’язку всіх полів форм до `<label htmlFor="...">`, а повідомлень про помилки валідації — через `aria-invalid` та `aria-describedby` із `role="alert"`.
- Живі області (`aria-live="polite"`, `role="status"`) для індикаторів завантаження, оновлення кількості та підтвердження замовлення.
- Контрастні кольори та видимий фокус (`:focus-visible`) для повної навігації з клавіатури (Tab / Shift+Tab / Enter / Space).

> **Примітка щодо axe DevTools:** Перед поданням роботи відкрийте маршрути `/`, `/products/1`, `/cart` та `/non-existent` у браузері та запустіть розширення **axe DevTools**, щоб зафіксувати 0 порушень (0 violations) на розгорнутому сайті.

---

## Підсумок зробленого за рівнями

### Рівень E

- Ініціалізовано проєкт на Vite + React + TypeScript.
- Створено компоненти з типізованими пропсами (`ProductCard`, `SearchFilterBar`, `StatusMessage`, `Header`, `Footer`, `Layout`).
- Використано `useState` (керована форма пошуку та кількість товару) і `useEffect` (синхронізація кошика з `localStorage`, оновлення `document.title`).
- Реалізовано списки зі стабільними ключами (`product.id`, `category.slug`), обробники подій та перевірки `npm run lint` / `npm run format:check`.

### Рівень D

- Додано маршрутизацію на `react-router-dom` (`/`, `/products/:id`, `/cart`, `*`) і конфігурацію `vercel.json` із rewrite на `/index.html`.
- Усі запити винесено в окремий модуль `src/api/productsApi.ts` із базовою адресою через `VITE_API_BASE_URL`.
- Реалізовано стани завантаження, помилки (з кнопкою «Спробувати знову») та порожнього результату.
- Забезпечено скасування запитів у `useEffect` через `AbortController`.

### Рівень C

- Створено спільний стан кошика через `useReducer` (`src/context/cartReducer.ts`) і `Context` (`src/context/CartContext.tsx`), який читають компоненти з різних гілок дерева (`Header`, `ProductCard`, `ProductDetailPage`, `CartPage`, `CheckoutForm`).
- Реалізовано власний хук `useAsyncFetch` (`src/hooks/useAsyncFetch.ts`), який усуває дублювання логіки асинхронних запитів, обробки помилок, `retry` та `AbortController`.
- Додано форму оформлення замовлення (`src/components/CheckoutForm.tsx`) на базі `react-hook-form` + `zod` (`@hookform/resolvers/zod`) із `aria-invalid`/`aria-describedby`, надсиланням `POST /carts/add` та відображенням успіху/помилки сервера.

---

## Використання AI (§6)

- **Інструмент:** AI-асистент у середовищі розробки (Antigravity).
- **Для чого використовувався:** генерація початкової структури проєкту, компонентів, типізації TypeScript, стилів, а також оформлення документації та Mermaid-діаграм у `README.md`. Код перевірено локально командами `npm run lint`, `npm run format:check` та `npm run build`.
