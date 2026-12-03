import { SegmentButtons } from './SegmentButtons';
import { useIndicator } from './useIndicator';
import type { SegmentedProps } from './SegmentedProps';
import styles from './Segmented.module.css';

export function Segmented<T extends string>(props: SegmentedProps<T>): React.JSX.Element {
  const ref = useIndicator(`${props.value}|${String(props.compact)}`);
  return (
    <div ref={ref} className={styles.segmented} {...groupAttributes(props)}>
      <SegmentButtons {...props} />
    </div>
  );
}

const GROUP = { role: 'group', 'data-glass': true } as const;

type Props<T extends string> = SegmentedProps<T>;

function groupAttributes<T extends string>(props: Props<T>): object {
  const style = { '--count': props.options.length };
  return { ...GROUP, style, 'aria-label': props.label, 'data-compact': props.compact === true };
}
