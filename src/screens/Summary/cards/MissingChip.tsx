import { UploadIcon } from '../../../ui/icons/UploadIcon';
import styles from './OperationsArt.module.css';

export function MissingChip(): React.JSX.Element {
  return (
    <span className={styles.missing}>
      <UploadIcon />
    </span>
  );
}
