import { useNavigation } from '../../app/useNavigation';
import type { DateSpan } from '../../domain/analytics/DateSpan';
import type { Category } from '../../domain/categories/Category';
import type { ChartMode } from '../../domain/periods/ChartMode';
import { spanChip } from './spanChip';

type OpenCategory = (category: Category) => void;

export function useCategoryPeriodSearch(span: DateSpan, mode: ChartMode): OpenCategory {
  const { open } = useNavigation();
  return ({ id, name }) => {
    const category = { kind: 'category', id, label: name } as const;
    open({ name: 'search', chips: [spanChip(span, mode), category] });
  };
}
