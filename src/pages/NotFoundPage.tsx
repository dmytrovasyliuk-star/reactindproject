import { Link } from 'react-router-dom';
import { useDocumentTitle } from '../hooks/useDocumentTitle';

export function NotFoundPage() {
  useDocumentTitle('Сторінку не знайдено');

  return (
    <section className="page-section not-found-box" aria-labelledby="not-found-title">
      <p className="not-found-code" aria-hidden="true">
        404
      </p>
      <h1 id="not-found-title" className="page-title">
        Сторінку не знайдено
      </h1>
      <p className="page-subtitle">
        Запитана адреса не існує або була переміщена. Поверніться на головну сторінку каталогу.
      </p>
      <Link to="/" className="btn btn-primary">
        На головну
      </Link>
    </section>
  );
}
