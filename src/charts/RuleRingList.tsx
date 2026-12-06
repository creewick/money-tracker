import type { RingPart } from './RingPart';
import { RuleRingPart } from './RuleRingPart';

type Props = { parts: readonly RingPart[]; clipOf: (kind: string) => string };

export function RuleRingList({ parts, clipOf }: Props): React.JSX.Element {
  const shapes = parts.map((p) => <RuleRingPart key={p.kind} part={p} clipId={clipOf(p.kind)} />);
  return <>{shapes}</>;
}
