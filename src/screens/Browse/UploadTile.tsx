import { cx } from '../../ui/cx';
import { ChevronIcon } from '../../ui/icons/ChevronIcon';
import { DownloadIcon } from '../../ui/icons/DownloadIcon';
import { ResettingFileInput } from './ResettingFileInput';
import styles from '../../ui/Tile/Tile.module.css';

type Props = { onFiles: (files: readonly File[]) => void };

export function UploadTile({ onFiles }: Props): React.JSX.Element {
  return (
    <label className={cx(styles.tile, styles.wide)}>
      <span className={styles.actionIcon}>{<DownloadIcon />}</span>
      <span className={cx(styles.text, styles.name)}>Загрузить выписку</span>
      <ChevronIcon className={styles.chevron} />
      <ResettingFileInput onFiles={onFiles} />
    </label>
  );
}
