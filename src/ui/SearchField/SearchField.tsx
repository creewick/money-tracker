import { SearchIcon } from '../icons/SearchIcon';
import { SearchChips } from './SearchChips';
import { SearchClear } from './SearchClear';
import type { SearchQuery } from '../../domain/search/SearchQuery';
import type { SearchFieldProps } from './SearchFieldProps';
import { SearchInput } from './SearchInput';
import styles from './SearchField.module.css';

export function SearchField(props: SearchFieldProps): React.JSX.Element {
  return (
    <label className={styles.field} data-filled={isFilled(props.query)} data-glass>
      <span className={styles.icon}>{<SearchIcon />}</span>
      <SearchChips chips={props.query.chips} onRemove={props.onRemove} />
      <SearchInput {...props} />
      <SearchClear {...props} />
    </label>
  );
}

function isFilled({ text, chips }: SearchQuery): boolean {
  return text !== '' || chips.length > 0;
}
