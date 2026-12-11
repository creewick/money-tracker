import { BALANCE_LINE } from './BALANCE_LINE';
import type { BarChartGeometry } from './BarChartGeometry';
import type { MonthLineChartData } from './MonthLineChartData';
import { slotCenter } from './slotCenter';
import styles from './charts.module.css';

type Props = { data: MonthLineChartData; geo: BarChartGeometry };
type Value = number | null | undefined;

function dotAt(index: number, value: Value, geo: BarChartGeometry): React.JSX.Element | null {
  if (value === null || value === undefined) return null;
  const place = { cx: slotCenter(geo, index), cy: geo.y(value), r: BALANCE_LINE.dot };
  return <circle className={styles.dot} {...place} />;
}

function pickedDot({ data, geo }: Props, last: number): React.JSX.Element | null {
  const picked = data.selected ?? -1;
  return picked === last ? null : dotAt(picked, data.fact[picked] ?? data.forecast[picked], geo);
}

export function MonthLineDots(props: Props): React.JSX.Element {
  const last = props.data.fact.findLastIndex((value) => value !== null);
  return (
    <>
      {dotAt(last, props.data.fact[last], props.geo)}
      {pickedDot(props, last)}
    </>
  );
}
