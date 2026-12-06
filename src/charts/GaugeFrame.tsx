import type { CSSProperties } from 'react';
import { cx } from '../ui/cx';
import { GAUGE_VIEW_BOX } from './GAUGE_VIEW_BOX';
import type { GaugeRun } from './GaugeRun';
import { gaugeStyle } from './gaugeStyle';
import styles from './charts.module.css';
import gauge from './gauge.module.css';

type Props = { run: GaugeRun; extra?: CSSProperties; children: React.ReactNode };

const CLASS_NAME = cx(styles.chart, gauge.gauge);

export function GaugeFrame({ run, extra, children }: Props): React.JSX.Element {
  const style = { ...gaugeStyle(run), ...extra };
  return (
    <svg className={CLASS_NAME} style={style} viewBox={GAUGE_VIEW_BOX} aria-hidden="true">
      {children}
    </svg>
  );
}
