import styles from './charts.module.css';

const RING = { cx: 60, cy: 60, r: 50, pathLength: 100 } as const;
const PERCENT = 100;

export function PaydayRing({ share }: { share: number }): React.JSX.Element {
  const left = { '--p': (share * PERCENT).toFixed(2) };
  return (
    <svg className={styles.chart} viewBox="0 0 120 120" aria-hidden="true" style={left}>
      <circle className={styles.paydayTrack} {...RING} />
      <circle className={styles.paydayArc} {...RING} />
    </svg>
  );
}
