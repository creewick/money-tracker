import { BUILTIN_CATEGORY_ROWS } from './BUILTIN_CATEGORY_ROWS';
import type { Category } from './Category';

export const BUILTIN_CATEGORIES: readonly Category[] = BUILTIN_CATEGORY_ROWS.map(
  ([id, name, kind, color, icon, required]) => ({
    id,
    name,
    kind,
    color,
    icon,
    required,
    builtin: true,
  }),
);
