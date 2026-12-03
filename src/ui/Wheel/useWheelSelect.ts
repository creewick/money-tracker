import { useCallback } from 'react';
import type { WheelProps } from './WheelProps';

type Pick<T extends string> = Omit<WheelProps<T>, 'label' | 'render'>;

export function useWheelSelect<T extends string>(props: Pick<T>): (index: number) => void {
  const { items, selected, onSelect } = props;
  return useCallback(
    (index: number) => {
      const item = items[index];
      if (item !== undefined && item !== selected) onSelect(item);
    },
    [items, selected, onSelect],
  );
}
