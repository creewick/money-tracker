import { useState } from 'react';
import type { GaugeRun } from './GaugeRun';
import { gaugeStartAngle } from './gaugeStartAngle';

export function useGaugeRun(target: number): GaugeRun {
  const [run, setRun] = useState<GaugeRun>(() => ({ from: gaugeStartAngle(target), to: target }));
  if (run.to === target) return run;
  const next = { from: run.to, to: target };
  setRun(next);
  return next;
}
