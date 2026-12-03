import type { ChangeEvent } from 'react';
import styles from '../../ui/Tile/Tile.module.css';

type Props = { onFiles: (files: readonly File[]) => void };

export function FileInput({ onFiles }: Props): React.JSX.Element {
  const change = (event: ChangeEvent<HTMLInputElement>): void => {
    onFiles(Array.from(event.target.files ?? []));
  };
  const attributes = { type: 'file', accept: 'application/pdf,.pdf', multiple: true } as const;
  return <input {...attributes} className={styles.hiddenInput} onChange={change} />;
}
