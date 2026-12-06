import { RULE_RINGS } from './RULE_RINGS';
import type { RingPart } from './RingPart';
import styles from './ruleRings.module.css';

const { center, clipFrom, clipTo } = RULE_RINGS;

const GROWTH = { '--center': `${String(center)}px`, '--from': clipFrom / clipTo };

export function RuleRingClip({ part, id }: { part: RingPart; id: string }): React.JSX.Element {
  const style = { ...GROWTH, '--i': part.order };
  return (
    <clipPath id={id}>
      <circle className={styles.clip} cx={center} cy={center} r={clipTo} style={style} />
    </clipPath>
  );
}
