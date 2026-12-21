import { Link, NavLink } from 'react-router-dom';
import { ShoppingBag, ShoppingCart } from 'lucide-react';
import { useCart } from '../context/CartContext';

export function Header() {
  const { totalItems } = useCart();

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link">
          <ShoppingBag size={24} aria-hidden="true" />
          <span>NovaStore</span>
        </Link>

        <nav aria-label="Головна навігація" className="main-nav">
          <NavLink
            to="/"
            end
            className={({ isActive }) => (isActive ? 'nav-link nav-link-active' : 'nav-link')}
          >
            Каталог
          </NavLink>

          <NavLink
            to="/cart"
            className={({ isActive }) =>
              isActive ? 'nav-link nav-link-cart nav-link-active' : 'nav-link nav-link-cart'
            }
            aria-label={`Кошик, товарів у кошику: ${totalItems}`}
          >
            <ShoppingCart size={18} aria-hidden="true" />
            <span>Кошик</span>
            <span className="cart-badge" aria-hidden="true">
              {totalItems}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
