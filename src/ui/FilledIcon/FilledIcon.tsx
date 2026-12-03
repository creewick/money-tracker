import { ICON_PATHS } from '../icons/ICON_PATHS.generated';
import type { IconName } from '../icons/IconName';
import { IconPathView } from './IconPathView';
import styles from './FilledIcon.module.css';

export function FilledIcon({ name }: { name: IconName }): React.JSX.Element {
  return (
    <svg className={styles.icon} viewBox="0 0 256 256" aria-hidden="true">
      {ICON_PATHS[name].map((path) => (
        <IconPathView key={path.d} path={path} />
      ))}
    </svg>
  );
}
