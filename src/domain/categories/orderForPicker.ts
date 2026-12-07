import type { Category } from './Category';
import { pickerKind } from './pickerKind';

type Pick = { currentId: string; amount: number };

export function orderForPicker(categories: readonly Category[], pick: Pick): Category[] {
  const kind = pickerKind(categories, pick);
  const place = (c: Category): number => {
    if (c.id === 'none') return 2;
    if (c.id === 'own') return Number.MAX_SAFE_INTEGER;
    return Number(c.kind !== kind);
  };
  return [...categories].sort((a, b) => place(a) - place(b));
}
