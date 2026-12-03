import type { HintGroup } from '../../domain/search/HintGroup';
import { HintSection } from './HintSection';

export function HintSections({ groups }: { groups: readonly HintGroup[] }): React.JSX.Element {
  return (
    <>
      {groups.map((group) => (
        <HintSection key={group.title} group={group} />
      ))}
    </>
  );
}
