import { ruleVerdict } from '../../domain/rule/ruleVerdict';
import type { CategoriesData } from '../Categories/CategoriesData';
import { RuleHeadline } from './RuleHeadline';
import { RuleLists } from './RuleLists';
import { ruleOfMonth } from './ruleOfMonth';
import styles from './Rule.module.css';

type Props = { data: CategoriesData; month: string };

export function RuleBody({ data, month }: Props): React.JSX.Element {
  const rule = ruleOfMonth(data, month);
  if (rule.base === 0) return <p className={styles.empty}>За этот месяц нет операций.</p>;
  return (
    <>
      <RuleHeadline verdict={ruleVerdict(rule)} month={month} />
      <RuleLists rule={rule} scope={{ data, month }} />
    </>
  );
}
