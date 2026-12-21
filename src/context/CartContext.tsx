import { createContext, useContext, useEffect, useReducer, type ReactNode } from 'react';
import type { CartItem, OrderConfirmation, Product } from '../types/store';
import { cartReducer, type CartState } from './cartReducer';

const CART_STORAGE_KEY = 'novastore_cart_items_v1';

function loadInitialItems(): CartItem[] {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    return Array.isArray(parsed) ? (parsed as CartItem[]) : [];
  } catch {
    return [];
  }
}

interface CartContextValue {
  items: CartItem[];
  totalItems: number;
  subtotal: number;
  lastOrder: OrderConfirmation | null;
  addItem: (product: Product, quantity?: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  clearCart: () => void;
  setLastOrder: (order: OrderConfirmation | null) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const initialState: CartState = {
    items: loadInitialItems(),
    lastOrder: null,
  };

  const [state, dispatch] = useReducer(cartReducer, initialState);

  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(state.items));
    } catch {
      // Ігноруємо помилки квоти сховища
    }
  }, [state.items]);

  const totalItems = state.items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = state.items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  const value: CartContextValue = {
    items: state.items,
    totalItems,
    subtotal,
    lastOrder: state.lastOrder,
    addItem: (product, quantity = 1) =>
      dispatch({ type: 'ADD_ITEM', payload: { product, quantity } }),
    removeItem: (productId) => dispatch({ type: 'REMOVE_ITEM', payload: { productId } }),
    updateQuantity: (productId, quantity) =>
      dispatch({ type: 'UPDATE_QUANTITY', payload: { productId, quantity } }),
    clearCart: () => dispatch({ type: 'CLEAR_CART' }),
    setLastOrder: (order) => dispatch({ type: 'SET_LAST_ORDER', payload: order }),
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart має використовуватися всередині CartProvider');
  }
  return context;
}
