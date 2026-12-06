import type { RefObject } from 'react';
import { scrollBehavior } from '../scrollBehavior';
import { scrollWheelTo } from './scrollWheelTo';
import { useWheel } from './useWheel';
import { useWheelSelect } from './useWheelSelect';
import type { WheelProps } from './WheelProps';

type Controls = { ref: RefObject<HTMLDivElement | null>; pick: (index: number) => void };

export function useWheelControls<T extends string>(props: WheelProps<T>): Controls {
  const ref = useWheel(props.items.indexOf(props.selected), useWheelSelect(props));
  const pick = (index: number): void => {
    scrollWheelTo(ref.current, index, scrollBehavior());
  };
  return { ref, pick };
}
