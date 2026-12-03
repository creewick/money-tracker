import { Segmented } from '../../ui/Segmented/Segmented';
import { filterOptions } from './filterOptions';
import type { ViewProps } from './ViewProps';

export function FilterBar({ filter, setFilter, range, wide }: ViewProps): React.JSX.Element {
  const bar = {
    label: 'Фильтр',
    options: filterOptions(range.unsorted),
    value: filter,
    compact: wide,
  };
  return <Segmented {...bar} onChange={setFilter} />;
}
