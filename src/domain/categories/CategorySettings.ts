import type { Category } from './Category';
import type { CategoryEdit } from './CategoryEdit';

export type CategorySettings = {
  edits: Readonly<Record<string, CategoryEdit>>;
  deleted: readonly string[];
  created: readonly Category[];
  order?: readonly string[];
};
