import type { ReactNode } from 'react';
import { Page } from '../../../ui/Page/Page';
import { useSwitch } from '../../../ui/useSwitch';
import type { ArrangedCard } from '../ArrangedCard';
import { EditDone } from '../../../ui/Reorder/EditDone';
import type { PeriodChoice } from '../period/PeriodChoice';
import { periodCenter } from '../period/periodCenter';
import { EditableBody } from './EditableBody';
import { useFinishEditing } from './useFinishEditing';

type Props = { entries: readonly ArrangedCard[]; choice: PeriodChoice; year: ReactNode };

export function EditableSummary({ entries, choice, year }: Props): React.JSX.Element {
  const { on, show, hide } = useSwitch();
  const end = <EditDone editing={on} onDone={useFinishEditing(entries, hide)} />;
  return (
    <Page title="Сводка" center={periodCenter(on, choice)} end={end} snug>
      <EditableBody {...{ entries, choice, year, editing: on, onEdit: show }} />
    </Page>
  );
}
