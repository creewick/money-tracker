import type { DonutSegment } from './DonutSegment';
import { DonutSegmentView } from './DonutSegmentView';

export function DonutArcs({ segments }: { segments: readonly DonutSegment[] }): React.JSX.Element {
  return (
    <>
      {segments.map((s) => (
        <DonutSegmentView key={s.key} segment={s} />
      ))}
    </>
  );
}
