import type { ReactNode } from 'react';
import type { Drag } from './Drag';
import { RemoveBadge } from './RemoveBadge';
import { useSlot } from './useSlot';

type Props = { id: string; index: number; drag: Drag; onRemove: () => void; children: ReactNode };

export function ReorderSlot({ onRemove, children, ...input }: Props): React.JSX.Element {
  const { editing, ref, frame } = useSlot(input);
  return (
    <div ref={ref} {...frame}>
      {children}
      {editing ? <RemoveBadge label="Удалить" onClick={onRemove} /> : null}
    </div>
  );
}
