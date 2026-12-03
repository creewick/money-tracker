import { onValue } from '../Form/onValue';
import styles from './SearchField.module.css';

const ATTRIBUTES = {
  type: 'search',
  placeholder: 'Поиск',
  autoComplete: 'off',
  enterKeyHint: 'search',
} as const;

export function SearchInput({
  text,
  onType,
}: {
  text: string;
  onType: (text: string) => void;
}): React.JSX.Element {
  return <input className={styles.input} {...ATTRIBUTES} value={text} onChange={onValue(onType)} />;
}
