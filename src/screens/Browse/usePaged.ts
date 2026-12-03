import { useState } from 'react';

const PAGE_SIZE = 60;

type Paged<T> = { shown: readonly T[]; showMore: (() => void) | null };

export function usePaged<T>(items: readonly T[]): Paged<T> {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const showMore = (): void => {
    setLimit(limit + PAGE_SIZE);
  };
  return { shown: items.slice(0, limit), showMore: limit < items.length ? showMore : null };
}
