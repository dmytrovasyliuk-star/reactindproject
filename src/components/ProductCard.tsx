import { Link } from 'react-router-dom';
import { ShoppingCart, Star } from 'lucide-react';
import type { Product } from '../types/store';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
  quantityInCart: number;
}

export function ProductCard({ product, onAddToCart, quantityInCart }: ProductCardProps) {
  return (
    <article className="product-card">
      <Link to={`/products/${product.id}`} className="product-image-link">
        <img
          src={product.thumbnail}
          alt={product.title}
          className="product-image"
          loading="lazy"
          width={300}
          height={220}
        />
      </Link>

      <div className="product-body">
        <span className="product-category">{product.category}</span>
        <h2 className="product-title">
          <Link to={`/products/${product.id}`} className="product-title-link">
            {product.title}
          </Link>
        </h2>

        <div className="product-meta">
          <span className="product-price">${product.price.toFixed(2)}</span>
          <span className="product-rating" aria-label={`Рейтинг ${product.rating} з 5`}>
            <Star size={15} aria-hidden="true" className="star-icon" />
            <span>{product.rating.toFixed(1)}</span>
          </span>
        </div>

        <div className="product-actions">
          <button
            type="button"
            className="btn btn-primary btn-full"
            onClick={() => onAddToCart(product)}
          >
            <ShoppingCart size={16} aria-hidden="true" />
            <span>
              {quantityInCart > 0 ? `У кошику (${quantityInCart}) • Додати ще` : 'Додати в кошик'}
            </span>
          </button>
        </div>
      </div>
    </article>
  );
}
