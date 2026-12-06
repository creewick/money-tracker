import type { RuleShares } from '../domain/rule/RuleShares';
import { RULE_RINGS } from './RULE_RINGS';
import { RuleRingDefs } from './RuleRingDefs';
import { RuleRingList } from './RuleRingList';
import { ruleRingParts } from './ruleRingParts';
import { useSvgId } from './useSvgId';
import styles from './ruleRings.module.css';

const VIEW_BOX = `0 0 ${String(RULE_RINGS.size)} ${String(RULE_RINGS.size)}`;

export function RuleRings({ percents }: { percents: RuleShares }): React.JSX.Element {
  const id = useSvgId('rule');
  const props = { parts: ruleRingParts(percents), clipOf: (kind: string) => `${id}-${kind}` };
  return (
    <svg className={styles.rings} viewBox={VIEW_BOX} aria-hidden="true">
      <RuleRingDefs {...props} />
      <RuleRingList {...props} />
    </svg>
  );
}
