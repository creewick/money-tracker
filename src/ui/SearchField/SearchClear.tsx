import { CloseIcon } from '../icons/CloseIcon';
import type { SearchFieldProps } from './SearchFieldProps';
import styles from './SearchField.module.css';

export function SearchClear({ query, onClear }: SearchFieldProps): React.JSX.Element | null {
  if (query.text === '' && query.chips.length === 0) return null;
  return (
    <button type="button" className={styles.clear} aria-label="Очистить" onClick={onClear}>
      <CloseIcon />
    </button>
  );
}
