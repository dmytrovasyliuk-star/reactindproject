import { Link } from 'react-router-dom';
import { CheckCircle2, Minus, Plus, Trash2 } from 'lucide-react';
import { CheckoutForm } from '../components/CheckoutForm';
import { EmptyState } from '../components/StatusMessage';
import { useCart } from '../context/CartContext';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function CartPage() {
  useDocumentTitle('Кошик та оформлення');

  const { items, subtotal, totalItems, lastOrder, updateQuantity, removeItem, setLastOrder } =
    useCart();

  return (
    <section className="page-section" aria-labelledby="cart-title">
      <div className="page-header">
        <h1 id="cart-title" className="page-title">
          Кошик
        </h1>
        <p className="page-subtitle">
          Керуйте кількістю товарів та оформіть замовлення через форму нижче.
        </p>
      </div>

      {lastOrder && (
        <div className="order-success-banner" role="status" aria-live="polite">
          <div className="order-success-header">
            <CheckCircle2 size={24} aria-hidden="true" />
            <h2>Замовлення №{lastOrder.apiCartId} успішно оформлено!</h2>
          </div>
          <p>
            Дякуємо, <strong>{lastOrder.customer.fullName}</strong>! Запит на створення кошика
            надіслано до DummyJSON API ({lastOrder.createdAt}).
          </p>
          <p>
            Позицій: <strong>{lastOrder.totalQuantity}</strong> • Сума:{' '}
            <strong>${lastOrder.total.toFixed(2)}</strong> • Зі знижкою:{' '}
            <strong>${lastOrder.discountedTotal.toFixed(2)}</strong>
          </p>
          <div className="order-success-actions">
            <Link to="/" className="btn btn-primary" onClick={() => setLastOrder(null)}>
              Повернутися до каталогу
            </Link>
          </div>
        </div>
      )}

      {items.length === 0 && !lastOrder && (
        <EmptyState
          title="Ваш кошик порожній"
          description="Додайте товари з каталогу, щоб оформити замовлення."
        />
      )}

      {items.length === 0 && !lastOrder && (
        <div className="center-action">
          <Link to="/" className="btn btn-primary">
            Перейти до каталогу
          </Link>
        </div>
      )}

      {items.length > 0 && (
        <div className="cart-layout">
          <div className="cart-items-panel">
            <h2 className="section-title">Обрані товари ({totalItems})</h2>
            <ul className="cart-list">
              {items.map((item) => (
                <li key={item.product.id} className="cart-item">
                  <img
                    src={item.product.thumbnail}
                    alt={item.product.title}
                    className="cart-item-img"
                    width={80}
                    height={80}
                  />
                  <div className="cart-item-info">
                    <h3 className="cart-item-title">
                      <Link to={`/products/${item.product.id}`} className="product-title-link">
                        {item.product.title}
                      </Link>
                    </h3>
                    <p className="cart-item-price">
                      ${item.product.price.toFixed(2)} × {item.quantity} ={' '}
                      <strong>${(item.product.price * item.quantity).toFixed(2)}</strong>
                    </p>
                  </div>

                  <div className="cart-item-controls">
                    <button
                      type="button"
                      className="btn btn-icon"
                      aria-label={`Зменшити кількість ${item.product.title}`}
                      onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                    >
                      <Minus size={16} aria-hidden="true" />
                    </button>
                    <span className="qty-value" aria-live="polite">
                      {item.quantity}
                    </span>
                    <button
                      type="button"
                      className="btn btn-icon"
                      aria-label={`Збільшити кількість ${item.product.title}`}
                      onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                    >
                      <Plus size={16} aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      className="btn btn-danger-ghost"
                      aria-label={`Видалити ${item.product.title} з кошика`}
                      onClick={() => removeItem(item.product.id)}
                    >
                      <Trash2 size={16} aria-hidden="true" />
                    </button>
                  </div>
                </li>
              ))}
            </ul>

            <div className="cart-summary">
              <span>Разом до сплати:</span>
              <strong className="cart-subtotal">${subtotal.toFixed(2)}</strong>
            </div>
          </div>

          <CheckoutForm />
        </div>
      )}
    </section>
  );
}
