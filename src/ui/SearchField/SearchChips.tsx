import type { SearchChip } from '../../domain/search/SearchChip';
import { SearchChipView } from './SearchChipView';
import styles from './SearchField.module.css';

type Props = { chips: readonly SearchChip[]; onRemove: (id: string) => void };

export function SearchChips({ chips, onRemove }: Props): React.JSX.Element | null {
  if (chips.length === 0) return null;
  return (
    <span className={styles.chips}>
      {chips.map((chip) => (
        <SearchChipView key={`${chip.kind}:${chip.id}`} chip={chip} onRemove={onRemove} />
      ))}
    </span>
  );
}
