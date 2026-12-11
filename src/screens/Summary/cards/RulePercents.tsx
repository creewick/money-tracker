import { Fragment } from 'react';
import type { RuleBreakdown } from '../../../domain/rule/RuleBreakdown';
import { CardValue } from '../../../ui/GlassCard/CardValue';
import { ruleShareLines } from '../../../ui/ruleShareLines';
import type { ShareLine } from '../../../ui/ShareLines/ShareLine';
import styles from './RulePercents.module.css';

function PercentPart({ line, first }: { line: ShareLine; first: boolean }): React.JSX.Element {
  return (
    <>
      {first ? null : <span className={styles.slash}>/</span>}
      <span style={{ color: line.color }}>{line.percent}</span>
    </>
  );
}

function PercentParts({ rule }: { rule: RuleBreakdown }): React.JSX.Element {
  const parts = ruleShareLines(rule).map((line, index) => (
    <Fragment key={line.key}>
      <PercentPart line={line} first={index === 0} />
    </Fragment>
  ));
  return <span className={styles.parts}>{parts}</span>;
}

export function RulePercents({ rule }: { rule: RuleBreakdown }): React.JSX.Element {
  return (
    <CardValue>
      <PercentParts rule={rule} />
    </CardValue>
  );
}
