import { Page } from '../../../ui/Page/Page';
import { useSwitch } from '../../../ui/useSwitch';
import type { ArrangedCard } from '../ArrangedCard';
import { EditDone } from '../../../ui/Reorder/EditDone';
import { useFinishEditing } from './useFinishEditing';
import { SummaryBody } from './SummaryBody';

type Props = { entries: readonly ArrangedCard[] };

export function EditableSummary({ entries }: Props): React.JSX.Element {
  const { on, show, hide } = useSwitch();
  const end = <EditDone editing={on} onDone={useFinishEditing(entries, hide)} />;
  return (
    <Page title="Сводка" end={end} snug>
      <SummaryBody entries={entries} editing={on} onEdit={show} />
    </Page>
  );
}
