import { SearchIcon } from '../icons/SearchIcon';
import { SearchChips } from './SearchChips';
import { SearchClear } from './SearchClear';
import type { SearchFieldProps } from './SearchFieldProps';
import { SearchInput } from './SearchInput';
import styles from './SearchField.module.css';

export function SearchField(props: SearchFieldProps): React.JSX.Element {
  return (
    <label className={styles.field}>
      <span className={styles.icon}>{<SearchIcon />}</span>
      <SearchChips chips={props.query.chips} onRemove={props.onRemove} />
      <SearchInput text={props.query.text} onType={props.onType} />
      <SearchClear {...props} />
    </label>
  );
}
