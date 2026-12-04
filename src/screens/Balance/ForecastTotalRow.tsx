import type { CategoryForecastList } from '../../domain/forecast/CategoryForecastList';
import { ChevronIcon } from './ChevronIcon';
import { FLOW_TITLES } from './FLOW_TITLES';
import { ForecastFigures } from './ForecastFigures';
import styles from './Balance.module.css';

type Props = { list: CategoryForecastList; past: boolean; scale: number; onToggle: () => void };

export function ForecastTotalRow({ list, past, scale, onToggle }: Props): React.JSX.Element {
  const name = [FLOW_TITLES[list.kind], <ChevronIcon key="c" />];
  const figures = { kind: list.kind, fact: list.fact, total: list.total, past, scale };
  return (
    <button type="button" className={styles.totalRow} onClick={onToggle}>
      <span className={styles.totalName}>{name}</span>
      <ForecastFigures {...figures} />
    </button>
  );
}
