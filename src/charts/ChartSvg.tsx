import type { ReactNode } from 'react';
import { CHART_BOX } from './CHART_BOX';
import type { ChartBox } from './ChartBox';
import { ChartReveal } from './ChartReveal';
import styles from './charts.module.css';

const WIPE_BLEED = 8;

type Props = {
  tone?: 'saving' | undefined;
  motion?: 'wipe';
  box?: ChartBox;
  children: ReactNode;
};

export function ChartSvg({ tone, motion, box = CHART_BOX, children }: Props): React.JSX.Element {
  const viewBox = `0 0 ${String(box.width)} ${String(box.height)}`;
  const looks = { 'data-tone': tone, 'data-motion': motion, viewBox, 'aria-hidden': true };
  const svg = (
    <svg className={styles.chart} {...looks}>
      {children}
    </svg>
  );
  return motion === 'wipe' ? <ChartReveal bleed={WIPE_BLEED}>{svg}</ChartReveal> : svg;
}
