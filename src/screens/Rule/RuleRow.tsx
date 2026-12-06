import { IconChip } from '../../ui/IconChip/IconChip';
import { RuleBar } from './RuleBar';
import { RuleFigures } from './RuleFigures';
import type { RuleRowData } from './RuleRowData';
import styles from './Rule.module.css';

type Props = { data: RuleRowData; onOpen: () => void };

export function RuleRow({ data: d, onOpen }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.row} onClick={onOpen}>
      <IconChip color={d.category.color} icon={d.category.icon} solid />
      <span className={styles.name}>{d.name}</span>
      <RuleFigures share={d.share} amount={d.amount} />
      <RuleBar kind={d.kind} fill={d.fill} />
    </button>
  );
}
