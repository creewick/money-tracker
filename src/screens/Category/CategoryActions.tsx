import type { SearchChip } from '../../domain/search/SearchChip';
import { isShownInTrends } from '../../domain/categories/isShownInTrends';
import { SubjectActions } from '../Subject/SubjectActions';
import type { CategorySectionProps } from './CategorySectionProps';

export function CategoryActions({ category }: CategorySectionProps): React.JSX.Element {
  const chip: SearchChip = { kind: 'category', id: category.id, label: category.name };
  const withTrends = category.kind === 'expense' && isShownInTrends(category);
  return <SubjectActions chip={chip} trendsSubject={withTrends ? category.id : null} />;
}
