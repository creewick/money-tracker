import styles from './StrokeIcon.module.css';

export function FaceIdIcon(): React.JSX.Element {
  return (
    <svg className={styles.icon} viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 8V6a3 3 0 0 1 3-3h2M16 3h2a3 3 0 0 1 3 3v2M21 16v2a3 3 0 0 1-3 3h-2M8 21H6a3 3 0 0 1-3-3v-2" />
      <path d="M9 9v1.5M15 9v1.5M12 9v4.5h-1M9.5 16a3.5 3.5 0 0 0 5 0" />
    </svg>
  );
}
