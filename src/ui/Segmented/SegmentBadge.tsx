import styles from './Segmented.module.css';

export function SegmentBadge({ count }: { count: number | undefined }): React.JSX.Element | null {
  if (count === undefined || count === 0) return null;
  return <span className={styles.badge}>{count}</span>;
}
