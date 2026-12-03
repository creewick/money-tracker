import type { SearchChip } from '../../domain/search/SearchChip';
import { bindArg } from '../bindArg';
import { ChipCross } from './ChipCross';
import styles from './SearchField.module.css';

type Props = { chip: SearchChip; onRemove: (id: string) => void };

export function SearchChipView({ chip, onRemove }: Props): React.JSX.Element {
  const remove = bindArg(onRemove, chip.id);
  return (
    <button type="button" className={styles.chip} aria-label={chip.label} onClick={remove}>
      {chip.label}
      <ChipCross />
    </button>
  );
}
