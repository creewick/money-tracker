import { barRects } from './barRects';
import { BAR_GAP, TIGHT_BAR_GAP } from './BAR_GAP';
import { ChartSvg } from './ChartSvg';
import styles from './charts.module.css';

type Props = { values: readonly (number | null)[]; tone: 'expense' | 'saving'; tight?: boolean };

export function Bars({ values, tone, tight = false }: Props): React.JSX.Element {
  return (
    <ChartSvg tone={tone}>
      {barRects(values, tight ? TIGHT_BAR_GAP : BAR_GAP).map(({ key, ...rect }) => (
        <rect key={key} className={styles.bar} style={{ '--i': key }} {...rect} rx="1.5" />
      ))}
    </ChartSvg>
  );
}
