import { useCallback, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ShoppingCart, Star } from 'lucide-react';
import { fetchProductById } from '../api/productsApi';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusMessage';
import { useCart } from '../context/CartContext';
import { useAsyncFetch } from '../hooks/useAsyncFetch';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { addItem, items } = useCart();
  const [quantity, setQuantity] = useState<number>(1);
  const [addedFeedback, setAddedFeedback] = useState<boolean>(false);

  const productFetcher = useCallback(
    (signal: AbortSignal) => {
      if (!id) {
        return Promise.reject(new Error('Не вказано ідентифікатор товару.'));
      }
      return fetchProductById(id, signal);
    },
    [id],
  );

  const { data: product, isLoading, error, retry } = useAsyncFetch(productFetcher);

  useDocumentTitle(product ? product.title : 'Деталі товару');

  const quantityInCart = product
    ? (items.find((item) => item.product.id === product.id)?.quantity ?? 0)
    : 0;

  function handleAddToCart() {
    if (!product) return;
    addItem(product, quantity);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  }

  return (
    <section className="page-section" aria-labelledby="product-detail-title">
      <div className="back-nav">
        <Link to="/" className="back-link">
          <ArrowLeft size={16} aria-hidden="true" />
          <span>Назад до каталогу</span>
        </Link>
      </div>

      {isLoading && <LoadingState message="Завантаження інформації про товар..." />}

      {!isLoading && error && <ErrorState message={error} onRetry={retry} />}

      {!isLoading && !error && !product && (
        <EmptyState
          title="Товар не знайдено"
          description="Можливо, товар був видалений або вказано невірний ідентифікатор."
        />
      )}

      {!isLoading && !error && product && (
        <div className="detail-grid">
          <div className="detail-media">
            <img
              src={product.images[0] || product.thumbnail}
              alt={product.title}
              className="detail-image"
            />
          </div>

          <div className="detail-info">
            <span className="product-category">{product.category}</span>
            <h1 id="product-detail-title" className="page-title">
              {product.title}
            </h1>

            <div className="detail-meta">
              <span className="detail-price">${product.price.toFixed(2)}</span>
              {product.discountPercentage > 0 && (
                <span className="discount-badge">-{product.discountPercentage.toFixed(0)}%</span>
              )}
              <span className="product-rating" aria-label={`Рейтинг ${product.rating} з 5`}>
                <Star size={16} aria-hidden="true" className="star-icon" />
                <span>{product.rating.toFixed(1)}</span>
              </span>
            </div>

            <p className="detail-description">{product.description}</p>

            <dl className="detail-specs">
              {product.brand && (
                <div className="spec-row">
                  <dt>Бренд</dt>
                  <dd>{product.brand}</dd>
                </div>
              )}
              <div className="spec-row">
                <dt>Наявність</dt>
                <dd>{product.stock > 0 ? `В наявності (${product.stock} шт.)` : 'Немає'}</dd>
              </div>
            </dl>

            <div className="detail-purchase">
              <div className="qty-field">
                <label htmlFor="detail-qty" className="form-label">
                  Кількість
                </label>
                <input
                  id="detail-qty"
                  type="number"
                  min={1}
                  max={Math.max(product.stock, 1)}
                  value={quantity}
                  onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                  className="form-input qty-input"
                />
              </div>

              <button
                type="button"
                className="btn btn-primary"
                onClick={handleAddToCart}
                disabled={product.stock === 0}
              >
                <ShoppingCart size={18} aria-hidden="true" />
                <span>Додати в кошик</span>
              </button>
            </div>

            <div aria-live="polite" className="live-feedback">
              {addedFeedback && (
                <p className="feedback-success">
                  Товар додано! У кошику зараз: {quantityInCart} шт.{' '}
                  <Link to="/cart" className="inline-link">
                    Перейти до кошика
                  </Link>
                </p>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
