import type { OperationRecord } from '../../domain/search/OperationRecord';
import { localToday } from '../../state/localToday';
import { OperationList } from '../../ui/OperationList/OperationList';
import { Section } from '../../ui/Section/Section';
import { FoundSummary } from './FoundSummary';
import { ShowMoreButton } from './ShowMoreButton';
import { usePaged } from './usePaged';

type Props = { records: readonly OperationRecord[] };

export function PagedOperations({ records }: Props): React.JSX.Element {
  const { shown, showMore } = usePaged(records);
  return (
    <Section title="Операции" action={<FoundSummary records={records} />}>
      <OperationList records={shown} today={localToday()} />
      {showMore === null ? null : <ShowMoreButton onClick={showMore} />}
    </Section>
  );
}
