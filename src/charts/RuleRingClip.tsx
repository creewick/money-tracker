import { RULE_RINGS } from './RULE_RINGS';
import type { RingPart } from './RingPart';
import styles from './ruleRings.module.css';

const { center, clipTo } = RULE_RINGS;

export function RuleRingClip({ part, id }: { part: RingPart; id: string }): React.JSX.Element {
  const style = { '--i': part.order };
  return (
    <clipPath id={id}>
      <circle className={styles.clip} cx={center} cy={center} r={clipTo} style={style} />
    </clipPath>
  );
}
