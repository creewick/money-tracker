import styles from './Payday.module.css';

type Props = { value: string; negative: boolean };

export function PaydayStatValue({ value, negative }: Props): React.JSX.Element {
  return (
    <span className={styles.statValue} data-negative={negative}>
      {value}
      <span className={styles.statUnit}>₸</span>
    </span>
  );
}
