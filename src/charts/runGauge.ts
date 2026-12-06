import { prefersLessMotion } from '../ui/prefersLessMotion';
import { GAUGE_MOTION_END } from './GAUGE_MOTION';
import { gaugeAngleAt } from './gaugeAngleAt';
import { playFrames } from './playFrames';

type Run = { from: number; to: number; onFrame: (angle: number) => void };

export function runGauge({ from, to, onFrame }: Run): () => void {
  if (from === to || prefersLessMotion()) {
    onFrame(to);
    return () => undefined;
  }
  return playFrames(GAUGE_MOTION_END, (seconds) => {
    onFrame(gaugeAngleAt(seconds, { from, to }));
  });
}
