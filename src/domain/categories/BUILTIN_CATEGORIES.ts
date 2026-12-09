import { BUILTIN_CATEGORY_ROWS } from './BUILTIN_CATEGORY_ROWS';
import type { Category } from './Category';
import { HIDDEN_IN_TRENDS_BY_DEFAULT } from './HIDDEN_IN_TRENDS_BY_DEFAULT';

export const BUILTIN_CATEGORIES: readonly Category[] = BUILTIN_CATEGORY_ROWS.map(
  ([id, name, kind, color, icon, required]) => ({
    id,
    name,
    kind,
    color,
    icon,
    required,
    builtin: true,
    ...(HIDDEN_IN_TRENDS_BY_DEFAULT.has(id) ? { showInTrends: false } : {}),
  }),
);
