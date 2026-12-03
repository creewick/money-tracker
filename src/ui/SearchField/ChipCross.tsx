import { CloseIcon } from '../icons/CloseIcon';
import styles from './SearchField.module.css';

export function ChipCross(): React.JSX.Element {
  return <span className={styles.chipX}>{<CloseIcon />}</span>;
}
