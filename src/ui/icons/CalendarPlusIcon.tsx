import styles from './StrokeIcon.module.css';

const PATHS = [
  'M8 2v4',
  'M16 2v4',
  'M21 13V6a2 2 0 0 0-2-2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h8',
  'M3 10h18',
  'M16 19h6',
  'M19 16v6',
];

export function CalendarPlusIcon(): React.JSX.Element {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      {PATHS.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
