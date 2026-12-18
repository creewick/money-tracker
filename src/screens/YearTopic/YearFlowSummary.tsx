import type { YearFlow } from '../../domain/year/YearFlow';
import type { YearFigures } from '../Year/YearFigures';
import { YearFlowHead } from './YearFlowHead';
import { YearFlowTip } from './YearFlowTip';
import styles from '../Months/Months.module.css';

type Props = { figures: YearFigures; flow: YearFlow; selected: number | null };

export function YearFlowSummary({ figures, flow, selected }: Props): React.JSX.Element {
  return (
    <div className={styles.summary} data-selected={selected !== null}>
      <YearFlowHead figures={figures} flow={flow} />
      {selected === null ? null : <YearFlowTip {...{ figures, flow, selected }} />}
    </div>
  );
}
