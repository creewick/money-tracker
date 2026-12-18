import { useState } from 'react';
import { BarChart } from '../../charts/BarChart';
import { sumYearWeekdays } from '../../domain/year/sumYearWeekdays';
import type { YearData } from '../Year/YearData';
import { weekdayChartData } from './weekdayChartData';
import { YearWeekdaySummary } from './YearWeekdaySummary';
import styles from '../Months/Months.module.css';

export function YearWeekdayChart({ data }: { data: YearData }): React.JSX.Element {
  const [selected, select] = useState<number | null>(null);
  const values = sumYearWeekdays(data.operations, data.categories, data.year);
  return (
    <section className={styles.chartSection}>
      <YearWeekdaySummary values={values} selected={selected} />
      <BarChart data={weekdayChartData(values, selected)} onPick={select} />
    </section>
  );
}
