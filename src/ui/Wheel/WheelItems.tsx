import { WheelItem } from './WheelItem';
import type { WheelProps } from './WheelProps';

type Props<T extends string> = WheelProps<T> & { onPick: (index: number) => void };

export function WheelItems<T extends string>(props: Props<T>): React.JSX.Element {
  const items = props.items.map((item, index) => (
    <WheelItem key={item} item={item} index={index} wheel={props} />
  ));
  return <>{items}</>;
}
