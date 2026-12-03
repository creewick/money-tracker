import styles from './InfoRow.module.css';

type InfoRowProps = { label: string; value: string };

export function InfoRow({ label, value }: InfoRowProps): React.JSX.Element {
  return (
    <div className={styles.row}>
      <span>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}
