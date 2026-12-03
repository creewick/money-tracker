import type { IconPath } from '../icons/IconPath';
import styles from './FilledIcon.module.css';

export function IconPathView({ path }: { path: IconPath }): React.JSX.Element {
  const fillRule: 'evenodd' | undefined = path.evenOdd === true ? 'evenodd' : undefined;
  const attributes = { fillRule, strokeWidth: path.stroke, 'data-open': path.open === true };
  return <path className={styles.path} d={path.d} {...attributes} />;
}
