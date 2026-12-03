import type { ReactNode } from 'react';
import { CHART_BOX } from './CHART_BOX';
import styles from './charts.module.css';

const SVG_BASE = {
  viewBox: `0 0 ${String(CHART_BOX.width)} ${String(CHART_BOX.height)}`,
  'aria-hidden': true,
};

type Props = { tone?: 'expense' | 'saving'; motion?: 'wipe'; children: ReactNode };

export function ChartSvg({ tone, motion, children }: Props): React.JSX.Element {
  const looks = { 'data-tone': tone, 'data-motion': motion };
  return (
    <svg className={styles.chart} {...SVG_BASE} {...looks}>
      {children}
    </svg>
  );
}
