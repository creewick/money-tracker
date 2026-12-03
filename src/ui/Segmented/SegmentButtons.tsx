import { SegmentButton } from './SegmentButton';
import type { SegmentedProps } from './SegmentedProps';
import styles from './Segmented.module.css';

export function SegmentButtons<T extends string>(props: SegmentedProps<T>): React.JSX.Element {
  const indicator = <span key="indicator" className={styles.indicator} />;
  const buttons = props.options.map((option) => (
    <SegmentButton key={option.value} option={option} segmented={props} />
  ));
  return <>{[indicator, ...buttons]}</>;
}
