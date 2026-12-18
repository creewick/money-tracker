import { periodKey } from '../../../domain/period/periodKey';
import { Page } from '../../../ui/Page/Page';
import { useSwitch } from '../../../ui/useSwitch';
import type { ArrangedCard } from '../ArrangedCard';
import { EditDone } from '../../../ui/Reorder/EditDone';
import type { PeriodChoice } from '../period/PeriodChoice';
import { periodCenter } from '../period/periodCenter';
import { useFinishEditing } from './useFinishEditing';
import { SummaryBody } from './SummaryBody';

type Props = { entries: readonly ArrangedCard[]; choice: PeriodChoice };

export function EditableSummary({ entries, choice }: Props): React.JSX.Element {
  const { on, show, hide } = useSwitch();
  const end = <EditDone editing={on} onDone={useFinishEditing(entries, hide)} />;
  return (
    <Page title="Сводка" center={periodCenter(on, choice)} end={end} snug>
      <SummaryBody key={periodKey(choice.period)} entries={entries} editing={on} onEdit={show} />
    </Page>
  );
}
