import { BAR_CHART } from './BAR_CHART';

export function monthBarWidth(slot: number): number {
  return Math.max(BAR_CHART.minBar, Math.min(BAR_CHART.maxWideBar, slot * BAR_CHART.barShare));
}
