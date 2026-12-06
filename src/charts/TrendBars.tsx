import { TREND_BARS } from './TREND_BARS';
import { TrendBarList } from './TrendBarList';
import { trendBarRects } from './trendBarRects';
import styles from './TrendBars.module.css';

type Props = { values: readonly number[]; usual: number; color: string };

const SVG_PROPS = {
  viewBox: `0 0 ${String(TREND_BARS.width)} ${String(TREND_BARS.height)}`,
  'aria-hidden': true,
} as const;

export function TrendBars({ values, usual, color }: Props): React.JSX.Element {
  const { bars, usualY } = trendBarRects(values, usual);
  return (
    <svg className={styles.bars} style={{ '--trend-color': color }} {...SVG_PROPS}>
      <TrendBarList bars={bars} />
      <line className={styles.usual} x1={0} x2={TREND_BARS.width} y1={usualY} y2={usualY} />
    </svg>
  );
}
