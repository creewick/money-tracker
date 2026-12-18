import { PillFrame } from './PillFrame';
import type { PillProps } from './PillProps';
import { PillStrip } from './PillStrip';
import { useIdleFlag } from './useIdleFlag';
import { usePillScroll } from './usePillScroll';

const SETTLE_MS = 150;

export function PeriodPill({ items, index, onIndex }: PillProps): React.JSX.Element {
  const { active, touch } = useIdleFlag(SETTLE_MS);
  const ref = usePillScroll(index, onIndex);
  return (
    <PillFrame active={active} onTouch={touch} selected={items[index]}>
      <PillStrip items={items} scrollRef={ref} onScroll={touch} />
    </PillFrame>
  );
}
