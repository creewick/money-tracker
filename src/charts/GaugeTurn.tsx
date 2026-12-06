import styles from './gauge.module.css';

export function GaugeTurn({ children }: { children: React.ReactNode }): React.JSX.Element {
  return <g className={styles.turn}>{children}</g>;
}
