import { Page } from '../../../ui/Page/Page';
import { useSwitch } from '../../../ui/useSwitch';
import type { ArrangedCard } from '../ArrangedCard';
import { EditDone } from '../../../ui/Reorder/EditDone';
import { SummaryOverview } from '../overview/SummaryOverview';
import { SummaryBody } from './SummaryBody';

type Props = { entries: readonly ArrangedCard[] };

export function EditableSummary({ entries }: Props): React.JSX.Element {
  const { on, show, hide } = useSwitch();
  const end = <EditDone editing={on} onDone={hide} />;
  return (
    <Page title="Сводка" end={end} snug>
      <SummaryOverview editing={on} />
      <SummaryBody entries={entries} editing={on} onEdit={show} />
    </Page>
  );
}
