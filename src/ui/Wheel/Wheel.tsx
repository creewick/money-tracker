import { WHEEL_SIZES } from './WHEEL_SIZES';
import { useWheelControls } from './useWheelControls';
import { WheelItems } from './WheelItems';
import type { WheelProps } from './WheelProps';
import styles from './Wheel.module.css';

const SIZES = {
  '--wheel-item': `${String(WHEEL_SIZES.item)}px`,
  '--wheel-gap': `${String(WHEEL_SIZES.gap)}px`,
};

export function Wheel<T extends string>(props: WheelProps<T>): React.JSX.Element {
  const { ref, pick } = useWheelControls(props);
  return (
    <div className={styles.wheel} style={SIZES}>
      <div ref={ref} className={styles.track}>
        {<WheelItems {...props} onPick={pick} />}
      </div>
    </div>
  );
}
