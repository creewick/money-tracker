import { FilledIcon } from '../FilledIcon/FilledIcon';
import type { IconName } from '../icons/IconName';
import styles from './GlassCard.module.css';

export function TitleIcon({ name }: { name: IconName | undefined }): React.JSX.Element | null {
  if (name === undefined) return null;
  return (
    <span className={styles.titleIcon}>
      <FilledIcon name={name} />
    </span>
  );
}
