import { useCallback, useState, type RefCallback } from 'react';
import { observeNear } from './observeNear';

const PAGE_SIZE = 60;

const nextLimit = (shown: number): number => shown + PAGE_SIZE;

type Reveal = { limit: number; sentinel: RefCallback<HTMLElement> };

/**
 * Сколько строк показать: добавляет ещё, когда метка в конце списка подходит к экрану.
 * Метку перерисовывают с ключом `limit`, чтобы проверка шла заново.
 */
export function useRevealMore(): Reveal {
  const [limit, setLimit] = useState(PAGE_SIZE);
  const sentinel = useCallback((node: HTMLElement | null) => {
    if (node === null) return undefined;
    return observeNear(node, () => {
      setLimit(nextLimit);
    });
  }, []);
  return { limit, sentinel };
}
