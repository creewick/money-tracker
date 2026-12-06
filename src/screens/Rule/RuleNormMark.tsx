import styles from './Rule.module.css';

export function RuleNormMark({ norm }: { norm: number }): React.JSX.Element {
  return <i className={styles.norm} style={{ left: `${String(norm)}%` }} />;
}
