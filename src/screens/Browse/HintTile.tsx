import type { SearchHint } from '../../domain/search/SearchHint';
import { searchActions } from '../../state/searchActions';
import { bindArg } from '../../ui/bindArg';
import { IconChip } from '../../ui/IconChip/IconChip';
import { TileText } from './TileText';
import styles from '../../ui/Tile/Tile.module.css';

export function HintTile({ hint }: { hint: SearchHint }): React.JSX.Element {
  return (
    <button type="button" className={styles.tile} onClick={bindArg(searchActions.add, hint.chip)}>
      <IconChip color={hint.color} icon={hint.icon} />
      <TileText name={hint.chip.label} />
    </button>
  );
}
