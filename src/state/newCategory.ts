import { createCategory } from '../domain/categories/createCategory';
import type { CategoryKind } from '../domain/categories/CategoryKind';
import { updateCategorySettings } from './updateCategorySettings';

const ID_LENGTH = 8;

export function newCategory(kind: CategoryKind): string {
  const id = `c${crypto.randomUUID().replaceAll('-', '').slice(0, ID_LENGTH)}`;
  updateCategorySettings((settings) => createCategory(settings, { kind, id })[0]);
  return id;
}
