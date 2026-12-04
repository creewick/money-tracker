import { isInterestRecord } from '../../domain/search/isInterestRecord';
import { Section } from '../../ui/Section/Section';
import { CategoryGroup } from './CategoryGroup';
import type { RecordProps } from './RecordProps';

export function OperationCategorySection({ record }: RecordProps): React.JSX.Element | null {
  if (isInterestRecord(record)) return null;
  return <Section title="Категория">{<CategoryGroup record={record} />}</Section>;
}
