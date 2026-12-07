import { useBrowseSearch } from '../../state/useBrowseSearch';
import { useSwitch } from '../../ui/useSwitch';
import { BrowsePage } from './BrowsePage';

export function BrowseScreen(): React.JSX.Element {
  const search = useBrowseSearch();
  const { on, show, hide } = useSwitch();
  return <BrowsePage search={search} editing={on} onEdit={show} onDone={hide} />;
}
