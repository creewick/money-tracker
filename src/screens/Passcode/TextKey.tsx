import styles from './Passcode.module.css';

type Props = { label: string; onClick: () => void };

export function TextKey({ label, onClick }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.textKey} onClick={onClick}>
      {label}
    </button>
  );
}
