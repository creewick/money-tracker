import type { SearchChip } from '../../domain/search/SearchChip';
import type { SearchHint } from '../../domain/search/SearchHint';
import { bindArg } from '../../ui/bindArg';
import { IconChip } from '../../ui/IconChip/IconChip';
import { TileText } from './TileText';
import styles from '../../ui/Tile/Tile.module.css';

type Props = { hint: SearchHint; onAdd: (chip: SearchChip) => void };

export function HintTile({ hint, onAdd }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.tile} onClick={bindArg(onAdd, hint.chip)}>
      <IconChip color={hint.color} icon={hint.icon} />
      <TileText name={hint.chip.label} />
    </button>
  );
}
