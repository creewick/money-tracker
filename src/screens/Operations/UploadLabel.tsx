import { UploadIcon } from '../../ui/icons/UploadIcon';
import { ResettingFileInput } from '../Browse/ResettingFileInput';
import styles from './Operations.module.css';

type Props = { onFiles: (files: readonly File[]) => void };

export function UploadLabel({ onFiles }: Props): React.JSX.Element {
  return (
    <label className={styles.upload} aria-label="Загрузить выписку" data-glass>
      <UploadIcon />
      <ResettingFileInput onFiles={onFiles} />
    </label>
  );
}
