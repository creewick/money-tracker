import { withHaptic } from '../withHaptic';
import { SegmentBadge } from './SegmentBadge';
import { SegmentLabel } from './SegmentLabel';
import type { SegmentedProps } from './SegmentedProps';
import type { SegmentOption } from './SegmentOption';
import styles from './Segmented.module.css';

type Props<T extends string> = { option: SegmentOption<T>; segmented: SegmentedProps<T> };

export function SegmentButton<T extends string>(props: Props<T>): React.JSX.Element {
  return (
    <button type="button" {...buttonAttributes(props)}>
      <SegmentLabel option={props.option} compact={props.segmented.compact === true} />
      <SegmentBadge count={props.option.badge} />
    </button>
  );
}

function buttonAttributes<T extends string>({ option, segmented }: Props<T>): object {
  const onClick = withHaptic(segmented.onChange, option.value);
  const pressed = option.value === segmented.value;
  return { className: styles.button, 'aria-pressed': pressed, 'aria-label': option.label, onClick };
}
