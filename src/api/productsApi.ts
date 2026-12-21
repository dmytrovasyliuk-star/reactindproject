import type {
  CartItem,
  CategoryItem,
  DummyCartApiResponse,
  Product,
  ProductsResponse,
} from '../types/store';

const API_BASE_URL =
  (import.meta.env.VITE_API_BASE_URL as string | undefined)?.replace(/\/+$/, '') ||
  'https://dummyjson.com';

async function requestJson<T>(url: string, init?: RequestInit): Promise<T> {
  const response = await fetch(url, init);
  if (!response.ok) {
    throw new Error(`Помилка запиту (${response.status}): не вдалося отримати дані з сервера.`);
  }
  return (await response.json()) as T;
}

export interface FetchProductsParams {
  query?: string;
  category?: string;
  limit?: number;
  skip?: number;
  signal?: AbortSignal;
}

export async function fetchProducts({
  query = '',
  category = '',
  limit = 24,
  skip = 0,
  signal,
}: FetchProductsParams): Promise<ProductsResponse> {
  const trimmedQuery = query.trim();

  if (trimmedQuery) {
    const searchUrl = `${API_BASE_URL}/products/search?q=${encodeURIComponent(
      trimmedQuery,
    )}&limit=${limit}&skip=${skip}`;
    const data = await requestJson<ProductsResponse>(searchUrl, { signal });
    if (category) {
      const filtered = data.products.filter((item) => item.category === category);
      return {
        ...data,
        products: filtered,
        total: filtered.length,
      };
    }
    return data;
  }

  if (category) {
    const categoryUrl = `${API_BASE_URL}/products/category/${encodeURIComponent(
      category,
    )}?limit=${limit}&skip=${skip}`;
    return requestJson<ProductsResponse>(categoryUrl, { signal });
  }

  const listUrl = `${API_BASE_URL}/products?limit=${limit}&skip=${skip}`;
  return requestJson<ProductsResponse>(listUrl, { signal });
}

export async function fetchCategories(signal?: AbortSignal): Promise<CategoryItem[]> {
  return requestJson<CategoryItem[]>(`${API_BASE_URL}/products/categories`, { signal });
}

export async function fetchProductById(id: string, signal?: AbortSignal): Promise<Product> {
  return requestJson<Product>(`${API_BASE_URL}/products/${encodeURIComponent(id)}`, { signal });
}

export async function submitCartOrder(
  items: CartItem[],
  signal?: AbortSignal,
): Promise<DummyCartApiResponse> {
  return requestJson<DummyCartApiResponse>(`${API_BASE_URL}/carts/add`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      userId: 1,
      products: items.map((item) => ({
        id: item.product.id,
        quantity: item.quantity,
      })),
    }),
    signal,
  });
}
