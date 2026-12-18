import { useState } from 'react';
import { MonthBarChart } from '../../charts/MonthBarChart';
import type { YearFlow } from '../../domain/year/YearFlow';
import type { YearData } from '../Year/YearData';
import { yearFiguresOf } from '../Year/yearFiguresOf';
import { yearFlowChartData } from './yearFlowChartData';
import { YearFlowSummary } from './YearFlowSummary';
import styles from '../Months/Months.module.css';

type Props = { data: YearData; flow: YearFlow };

export function YearFlowChart({ data, flow }: Props): React.JSX.Element {
  const [selected, select] = useState<number | null>(null);
  const figures = yearFiguresOf(data);
  return (
    <section className={styles.chartSection}>
      <YearFlowSummary {...{ figures, flow, selected }} />
      <MonthBarChart data={yearFlowChartData({ figures, flow, selected })} onPick={select} />
    </section>
  );
}
