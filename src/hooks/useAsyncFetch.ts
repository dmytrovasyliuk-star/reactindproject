import { useCallback, useEffect, useState } from 'react';

export interface AsyncFetchState<T> {
  data: T | null;
  isLoading: boolean;
  error: string | null;
  retry: () => void;
}

/**
 * Власний хук для асинхронних запитів із підтримкою скасування через AbortController
 * та повторної спроби (retry). Усуває дублювання логіки завантаження, помилок і
 * очищення ефектів між сторінками каталогу, категорій та деталей товару.
 */
export function useAsyncFetch<T>(fetcher: (signal: AbortSignal) => Promise<T>): AsyncFetchState<T> {
  const [data, setData] = useState<T | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState<number>(0);

  const retry = useCallback(() => {
    setReloadToken((prev) => prev + 1);
  }, []);

  useEffect(() => {
    const controller = new AbortController();

    async function run() {
      setIsLoading(true);
      setError(null);
      try {
        const result = await fetcher(controller.signal);
        if (!controller.signal.aborted) {
          setData(result);
          setIsLoading(false);
        }
      } catch (err: unknown) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        if (!controller.signal.aborted) {
          const message =
            err instanceof Error ? err.message : 'Сталася невідома помилка під час завантаження.';
          setError(message);
          setIsLoading(false);
        }
      }
    }

    void run();

    return () => {
      controller.abort();
    };
  }, [fetcher, reloadToken]);

  return { data, isLoading, error, retry };
}
