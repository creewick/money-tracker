import styles from './FilledIcon.module.css';

type FilledIconProps = { paths: readonly string[] };

export function FilledIcon({ paths }: FilledIconProps): React.JSX.Element {
  return (
    <svg className={styles.icon} viewBox="0 0 256 256" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}
