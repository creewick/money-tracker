import { isInterestRecord } from '../../domain/search/isInterestRecord';
import { Section } from '../../ui/Section/Section';
import { AddOperationCategory } from './AddOperationCategory';
import { CategoryGroup } from './CategoryGroup';
import type { RecordProps } from './RecordProps';

export function OperationCategorySection({ record }: RecordProps): React.JSX.Element | null {
  if (isInterestRecord(record)) return null;
  const add = <AddOperationCategory record={record} />;
  return (
    <Section title="Категория" action={add}>
      <CategoryGroup record={record} />
    </Section>
  );
}
