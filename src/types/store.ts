export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand?: string;
  thumbnail: string;
  images: string[];
}

export interface ProductsResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

export interface CategoryItem {
  slug: string;
  name: string;
  url: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface OrderProductSummary {
  id: number;
  title: string;
  price: number;
  quantity: number;
  total: number;
  discountPercentage: number;
  discountedPrice: number;
  thumbnail: string;
}

export interface DummyCartApiResponse {
  id: number;
  products: OrderProductSummary[];
  total: number;
  discountedTotal: number;
  userId: number;
  totalProducts: number;
  totalQuantity: number;
}

export interface CustomerOrderInfo {
  fullName: string;
  email: string;
  phone: string;
  city: string;
  address: string;
  paymentMethod: 'card' | 'cash';
}

export interface OrderConfirmation {
  apiCartId: number;
  total: number;
  discountedTotal: number;
  totalQuantity: number;
  customer: CustomerOrderInfo;
  createdAt: string;
}
