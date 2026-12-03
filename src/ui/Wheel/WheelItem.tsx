import { bindArg } from '../bindArg';
import type { WheelProps } from './WheelProps';
import styles from './Wheel.module.css';

type Wheel<T extends string> = WheelProps<T> & { onPick: (index: number) => void };
type Props<T extends string> = { item: T; index: number; wheel: Wheel<T> };

export function WheelItem<T extends string>({ item, index, wheel }: Props<T>): React.JSX.Element {
  const selected = item === wheel.selected;
  const state = { 'aria-label': wheel.label(item), 'aria-pressed': selected };
  return (
    <button type="button" className={styles.item} {...state} onClick={bindArg(wheel.onPick, index)}>
      {wheel.render(item, selected)}
    </button>
  );
}
