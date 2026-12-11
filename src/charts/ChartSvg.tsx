import type { ReactNode } from 'react';
import { CHART_BOX } from './CHART_BOX';
import { ChartReveal } from './ChartReveal';
import styles from './charts.module.css';

const SVG_BASE = {
  viewBox: `0 0 ${String(CHART_BOX.width)} ${String(CHART_BOX.height)}`,
  'aria-hidden': true,
};
const WIPE_BLEED = 8;

type Props = { tone?: 'expense' | 'saving'; motion?: 'wipe'; children: ReactNode };

export function ChartSvg({ tone, motion, children }: Props): React.JSX.Element {
  const looks = { 'data-tone': tone, 'data-motion': motion };
  const svg = (
    <svg className={styles.chart} {...SVG_BASE} {...looks}>
      {children}
    </svg>
  );
  return motion === 'wipe' ? <ChartReveal bleed={WIPE_BLEED}>{svg}</ChartReveal> : svg;
}
