import { useCallback, useState } from 'react';
import { fetchCategories, fetchProducts } from '../api/productsApi';
import { ProductCard } from '../components/ProductCard';
import { SearchFilterBar } from '../components/SearchFilterBar';
import { EmptyState, ErrorState, LoadingState } from '../components/StatusMessage';
import { useCart } from '../context/CartContext';
import { useAsyncFetch } from '../hooks/useAsyncFetch';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function CatalogPage() {
  useDocumentTitle('Каталог товарів');

  const [query, setQuery] = useState<string>('');
  const [category, setCategory] = useState<string>('');
  const { items, addItem } = useCart();

  const categoriesFetcher = useCallback((signal: AbortSignal) => fetchCategories(signal), []);
  const { data: categories } = useAsyncFetch(categoriesFetcher);

  const productsFetcher = useCallback(
    (signal: AbortSignal) => fetchProducts({ query, category, limit: 24, signal }),
    [query, category],
  );
  const { data: productsData, isLoading, error, retry } = useAsyncFetch(productsFetcher);

  function getQuantityInCart(productId: number): number {
    return items.find((item) => item.product.id === productId)?.quantity ?? 0;
  }

  function handleResetFilters() {
    setQuery('');
    setCategory('');
  }

  return (
    <section className="page-section" aria-labelledby="catalog-title">
      <div className="page-header">
        <h1 id="catalog-title" className="page-title">
          Каталог товарів
        </h1>
        <p className="page-subtitle">Обирайте товари, переглядайте деталі та додавайте у кошик.</p>
      </div>

      <SearchFilterBar
        initialQuery={query}
        selectedCategory={category}
        categories={categories ?? []}
        onSearchSubmit={setQuery}
        onCategoryChange={setCategory}
        onReset={handleResetFilters}
      />

      {isLoading && <LoadingState message="Завантаження каталогу товарів..." />}

      {!isLoading && error && <ErrorState message={error} onRetry={retry} />}

      {!isLoading && !error && productsData && productsData.products.length === 0 && (
        <EmptyState
          title="Товарів не знайдено"
          description="Спробуйте змінити пошуковий запит або скинути фільтр категорії."
          actionLabel="Скинути фільтри"
          onAction={handleResetFilters}
        />
      )}

      {!isLoading && !error && productsData && productsData.products.length > 0 && (
        <>
          <p className="results-summary" aria-live="polite">
            Показано {productsData.products.length} із {productsData.total} товарів
          </p>
          <div className="products-grid">
            {productsData.products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onAddToCart={(selected) => addItem(selected, 1)}
                quantityInCart={getQuantityInCart(product.id)}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
