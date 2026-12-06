import { ResettingFileInput } from './ResettingFileInput';
import styles from '../../ui/Section/Section.module.css';

type Props = { onFiles: (files: readonly File[]) => void };

export function UploadLink({ onFiles }: Props): React.JSX.Element {
  return (
    <label className={styles.link}>
      Загрузить выписку
      <ResettingFileInput onFiles={onFiles} />
    </label>
  );
}
