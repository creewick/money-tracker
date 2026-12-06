import type { RuleKind } from '../../domain/rule/RuleKind';
import { barStyle } from './barStyle';
import { RuleNormMark } from './RuleNormMark';
import styles from './Rule.module.css';

type Props = { kind: RuleKind; fill: number; norm?: number };

export function RuleBar({ kind, fill, norm }: Props): React.JSX.Element {
  return (
    <span className={styles.track}>
      <i className={styles.bar} style={barStyle(kind, fill)} />
      {norm === undefined ? null : <RuleNormMark norm={norm} />}
    </span>
  );
}
