import type { OperationFilter } from '../../domain/periods/OperationFilter';
import type { SegmentOption } from '../../ui/Segmented/SegmentOption';

export function filterOptions(unsorted: number): SegmentOption<OperationFilter>[] {
  return [
    { value: 'all', label: 'Все', icon: 'list' },
    { value: 'income', label: 'Доходы', icon: 'arrow-down-left' },
    { value: 'expense', label: 'Расходы', icon: 'arrow-up-right' },
    { value: 'unsorted', label: 'Разобрать', icon: 'circle-help', badge: unsorted },
  ];
}
