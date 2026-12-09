import styles from './StrokeIcon.module.css';

const PATHS = [
  'M8 2v4',
  'M16 2v4',
  'M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z',
  'M3 10h18',
];

export function CalendarIcon(): React.JSX.Element {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
