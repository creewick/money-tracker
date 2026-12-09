import { countFigures } from './countFigures';
import { habitHead } from './habitHead';
import type { HabitView } from './HabitView';
import { makeTrend } from './makeTrend';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';

export function countTrend(id: string, view: HabitView): Trend | null {
  const figures = countFigures(id, view);
  const { current, usual } = figures;
  if (usual < TRENDS.minRepeats || !isRepeatShift(current, usual)) return null;
  return makeTrend(habitHead('count', id, view), figures);
}

function isRepeatShift(current: number, usual: number): boolean {
  const ratio = current >= usual ? current / usual : usual / current;
  return Math.abs(current - usual) >= TRENDS.minRepeatGap && ratio >= TRENDS.repeatRatio;
}
