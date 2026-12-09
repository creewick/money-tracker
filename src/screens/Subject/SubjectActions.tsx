import type { SearchChip } from '../../domain/search/SearchChip';
import { FormGroup } from '../../ui/Form/FormGroup';
import { ListRow } from '../../ui/ListRow/ListRow';
import { ShowTrendsRow } from './ShowTrendsRow';
import { useShowOperations } from './useShowOperations';

type Props = { chip: SearchChip; trendsSubject: string | null };

export function SubjectActions({ chip, trendsSubject }: Props): React.JSX.Element {
  const showOperations = useShowOperations(chip);
  return (
    <FormGroup>
      <ListRow title="Показать операции" tone="accent" onClick={showOperations} />
      {trendsSubject === null ? null : <ShowTrendsRow subject={trendsSubject} />}
    </FormGroup>
  );
}
