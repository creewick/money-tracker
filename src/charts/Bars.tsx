import { barRects } from './barRects';
import { ChartSvg } from './ChartSvg';
import styles from './charts.module.css';

type Props = { values: readonly (number | null)[]; tone: 'expense' | 'saving' };

export function Bars({ values, tone }: Props): React.JSX.Element {
  return (
    <ChartSvg tone={tone}>
      {barRects(values).map(({ key, ...rect }) => (
        <rect key={key} className={styles.bar} style={{ '--i': key }} {...rect} rx="1.5" />
      ))}
    </ChartSvg>
  );
}
