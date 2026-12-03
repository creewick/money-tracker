import { onValue } from '../Form/onValue';
import type { SearchFieldProps } from './SearchFieldProps';
import styles from './SearchField.module.css';

const ATTRIBUTES = { type: 'search', autoComplete: 'off', enterKeyHint: 'search' } as const;
const PLACEHOLDER = 'Поиск';

export function SearchInput({ query, onType }: SearchFieldProps): React.JSX.Element {
  const placeholder = query.chips.length > 0 ? '' : PLACEHOLDER;
  const attributes = { ...ATTRIBUTES, placeholder, value: query.text, onChange: onValue(onType) };
  return <input className={styles.input} {...attributes} />;
}
