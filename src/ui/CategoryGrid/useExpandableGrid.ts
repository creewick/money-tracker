import type { RefObject } from 'react';
import { rootScale } from '../rootScale';
import { useElementSize } from '../useElementSize';
import { useSwitch } from '../useSwitch';
import { columnsIn } from './columnsIn';
import { useGrowing } from './useGrowing';

type Grid = {
  ref: RefObject<HTMLDivElement | null>;
  width: number;
  columns: number;
  expanded: boolean;
  onExpand: () => void;
};

export function useExpandableGrid(): Grid {
  const { ref, size } = useElementSize();
  const { on, show } = useSwitch();
  useGrowing(ref, on);
  const columns = columnsIn(size.width, rootScale());
  return { ref, width: size.width, columns, expanded: on, onExpand: show };
}
