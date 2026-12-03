import { Section } from '../../ui/Section/Section';
import { CategoryGroup } from './CategoryGroup';
import type { RecordProps } from './RecordProps';

export function OperationCategorySection({ record }: RecordProps): React.JSX.Element {
  return <Section title="Категория">{<CategoryGroup record={record} />}</Section>;
}
