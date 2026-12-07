import type { SearchSession } from '../../state/SearchSession';
import { Page } from '../../ui/Page/Page';
import { EditDone } from '../../ui/Reorder/EditDone';
import type { EditMode } from '../../ui/Reorder/EditMode';
import { EditModeContext } from '../../ui/Reorder/EditModeContext';
import { BrowseBody } from './BrowseBody';
import { SearchRow } from './SearchRow';

type Props = EditMode & { search: SearchSession; onDone: () => void };

export function BrowsePage({ search, onDone, ...mode }: Props): React.JSX.Element {
  const end = <EditDone editing={mode.editing} onDone={onDone} />;
  return (
    <EditModeContext value={mode}>
      <Page title="Обзор" accessory={<SearchRow search={search} />} end={end}>
        <BrowseBody search={search} />
      </Page>
    </EditModeContext>
  );
}
