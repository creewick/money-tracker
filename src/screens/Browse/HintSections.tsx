import type { HintGroup } from '../../domain/search/HintGroup';
import type { SearchChip } from '../../domain/search/SearchChip';
import { HintSection } from './HintSection';

type Props = { groups: readonly HintGroup[]; onAdd: (chip: SearchChip) => void };

export function HintSections({ groups, onAdd }: Props): React.JSX.Element {
  const sections = groups.map((group) => (
    <HintSection key={group.title} group={group} onAdd={onAdd} />
  ));
  return <>{sections}</>;
}
