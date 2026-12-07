import type { ReactNode } from 'react';
import { LeavingLayer } from './LeavingLayer';
import { useSwapped } from './useSwapped';
import styles from './CategoryGrid.module.css';

type Props = { id: string; render: (id: string) => ReactNode };

export function SwapLayers({ id, render }: Props): React.JSX.Element {
  const { now, was } = useSwapped(id);
  const leaving = was !== null && <LeavingLayer key={was}>{render(was)}</LeavingLayer>;
  const look = was === null ? styles.layer : styles.entering;
  const current = { className: look, children: render(now) };
  return <>{[leaving, <span {...current} key={now} />]}</>;
}
