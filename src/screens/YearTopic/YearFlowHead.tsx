import { formatAmount } from '../../domain/format/formatAmount';
import type { YearFlow } from '../../domain/year/YearFlow';
import { MonthValue } from '../Months/MonthValue';
import type { YearFigures } from '../Year/YearFigures';
import { flowAmount } from './flowAmount';
import { YEAR_FLOW_LOOKS } from './YEAR_FLOW_LOOKS';
import styles from '../Months/Months.module.css';

type Props = { figures: YearFigures; flow: YearFlow };

export function YearFlowHead({ figures, flow }: Props): React.JSX.Element {
  return (
    <div className={styles.head}>
      <span className={styles.label}>{YEAR_FLOW_LOOKS[flow].caption}</span>
      <MonthValue value={formatAmount(flowAmount(figures.totals, flow))} />
    </div>
  );
}
