import { RULE_COLORS } from '../ui/RULE_COLORS';
import type { RingPart } from './RingPart';
import { RuleRingShape } from './RuleRingShape';

type Props = { part: RingPart; clipId: string };

export function RuleRingPart({ part: { kind, pale, solid }, clipId }: Props): React.JSX.Element {
  const { solid: strong, pale: faint } = RULE_COLORS[kind];
  const grown = solid === null ? null : <RuleRingShape shape={solid} color={strong} />;
  return (
    <>
      <RuleRingShape shape={pale} color={faint} />
      <g clipPath={`url(#${clipId})`}>{grown}</g>
    </>
  );
}
