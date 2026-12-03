import { cx } from '../../ui/cx';
import { ChevronIcon } from '../../ui/icons/ChevronIcon';
import { FilledIcon } from '../../ui/FilledIcon/FilledIcon';
import styles from '../../ui/Tile/Tile.module.css';

type Props = { title: string; onClick: () => void };

export function WideLinkTile({ title, onClick }: Props): React.JSX.Element {
  return (
    <button type="button" className={cx(styles.tile, styles.wide)} onClick={onClick}>
      <span className={styles.actionIcon}>{<FilledIcon name="list" />}</span>
      <span className={cx(styles.text, styles.name)}>{title}</span>
      <ChevronIcon className={styles.chevron} />
    </button>
  );
}
