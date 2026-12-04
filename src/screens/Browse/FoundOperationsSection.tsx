import type { OperationRecord } from '../../domain/search/OperationRecord';
import { localToday } from '../../state/localToday';
import { EndlessOperationList } from '../../ui/OperationList/EndlessOperationList';
import { Section } from '../../ui/Section/Section';
import { FoundSummary } from './FoundSummary';

type Props = { records: readonly OperationRecord[] };

export function FoundOperationsSection({ records }: Props): React.JSX.Element {
  return (
    <Section title="Операции" action={<FoundSummary records={records} />}>
      <EndlessOperationList records={records} today={localToday()} />
    </Section>
  );
}
