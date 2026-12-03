import type { Category } from '../../domain/categories/Category';
import type { CategoryEdit } from '../../domain/categories/CategoryEdit';

export type CategorySectionProps = { category: Category; update: (edit: CategoryEdit) => void };
