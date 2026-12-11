import { ResizeArcIcon } from './ResizeArcIcon';
import type { ResizeGesture } from './ResizeGesture';
import styles from '../../../ui/Reorder/Reorder.module.css';

export function ResizeArcButton({ props }: Pick<ResizeGesture, 'props'>): React.JSX.Element {
  return (
    <button type="button" className={styles.resize} aria-label="Изменить размер" {...props}>
      <ResizeArcIcon />
    </button>
  );
}
