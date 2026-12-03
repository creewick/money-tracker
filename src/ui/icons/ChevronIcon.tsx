import { cx } from '../cx';
import styles from './ChevronIcon.module.css';

type ChevronIconProps = { className?: string | undefined };

export function ChevronIcon({ className }: ChevronIconProps): React.JSX.Element {
  return (
    <svg className={cx(styles.icon, className)} viewBox="0 0 24 24" aria-hidden="true">
      <path d="m9 18 6-6-6-6" />
    </svg>
  );
}
