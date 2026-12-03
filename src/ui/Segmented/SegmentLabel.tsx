import { FilledIcon } from '../FilledIcon/FilledIcon';
import type { SegmentOption } from './SegmentOption';
import styles from './Segmented.module.css';

type Props<T extends string> = { option: SegmentOption<T>; compact: boolean };

export function SegmentLabel<T extends string>({ option, compact }: Props<T>): React.JSX.Element {
  if (!compact || option.icon === undefined) return <>{option.label}</>;
  return <span className={styles.icon}>{<FilledIcon name={option.icon} />}</span>;
}
