import { RuleRings } from '../../charts/RuleRings';
import type { CategoriesData } from '../Categories/CategoriesData';
import { ruleOfMonth } from './ruleOfMonth';
import styles from './Rule.module.css';

type Props = { data: CategoriesData; month: string };

export function RuleHero({ data, month }: Props): React.JSX.Element {
  const { percents } = ruleOfMonth(data, month);
  return <div className={styles.hero}>{<RuleRings percents={percents} />}</div>;
}
