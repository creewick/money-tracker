import type { RingPart } from './RingPart';
import { RuleRingClip } from './RuleRingClip';

type Props = { parts: readonly RingPart[]; clipOf: (kind: string) => string };

export function RuleRingDefs({ parts, clipOf }: Props): React.JSX.Element {
  const clips = parts.map((part) => (
    <RuleRingClip key={part.kind} part={part} id={clipOf(part.kind)} />
  ));
  return <defs>{clips}</defs>;
}
