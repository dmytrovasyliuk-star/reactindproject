import { useState, type FormEvent } from 'react';
import { Search, X } from 'lucide-react';
import type { CategoryItem } from '../types/store';

interface SearchFilterBarProps {
  initialQuery: string;
  selectedCategory: string;
  categories: CategoryItem[];
  onSearchSubmit: (query: string) => void;
  onCategoryChange: (category: string) => void;
  onReset: () => void;
}

export function SearchFilterBar({
  initialQuery,
  selectedCategory,
  categories,
  onSearchSubmit,
  onCategoryChange,
  onReset,
}: SearchFilterBarProps) {
  const [inputValue, setInputValue] = useState<string>(initialQuery);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    onSearchSubmit(inputValue.trim());
  }

  function handleReset() {
    setInputValue('');
    onReset();
  }

  const hasFilters = Boolean(initialQuery || selectedCategory);

  return (
    <form className="filter-bar" onSubmit={handleSubmit} role="search" aria-label="Пошук товарів">
      <div className="filter-field filter-field-search">
        <label htmlFor="catalog-search" className="filter-label">
          Пошук за назвою
        </label>
        <div className="search-input-wrap">
          <input
            id="catalog-search"
            type="search"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Наприклад: phone, laptop, perfume..."
            className="form-input"
          />
          <button type="submit" className="btn btn-primary">
            <Search size={16} aria-hidden="true" />
            <span>Знайти</span>
          </button>
        </div>
      </div>

      <div className="filter-field">
        <label htmlFor="catalog-category" className="filter-label">
          Категорія
        </label>
        <select
          id="catalog-category"
          value={selectedCategory}
          onChange={(e) => onCategoryChange(e.target.value)}
          className="form-select"
        >
          <option value="">Усі категорії</option>
          {categories.map((category) => (
            <option key={category.slug} value={category.slug}>
              {category.name}
            </option>
          ))}
        </select>
      </div>

      {hasFilters && (
        <div className="filter-reset-wrap">
          <button type="button" className="btn btn-secondary" onClick={handleReset}>
            <X size={16} aria-hidden="true" />
            <span>Скинути</span>
          </button>
        </div>
      )}
    </form>
  );
}
