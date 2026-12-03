import styles from './Form.module.css';

type Props = { label: string; value: string };

export function InfoField({ label, value }: Props): React.JSX.Element {
  return (
    <div className={styles.row}>
      <span className={styles.grow}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}
