import { cx } from '../../../ui/cx';
import styles from '../Summary.module.css';

type Look = { editing: boolean; dragging: boolean; hidden: boolean };

export function frameClasses({ editing, dragging, hidden }: Look): string {
  return cx(
    styles.item,
    editing && !dragging && styles.shaking,
    (hidden || dragging) && styles.dim,
  );
}
