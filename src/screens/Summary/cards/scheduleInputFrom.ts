import type { ScheduleInput } from '../../../domain/plans/ScheduleInput';
import type { SummaryInput } from './SummaryInput';

export function scheduleInputFrom({ forecast, today }: SummaryInput): ScheduleInput | null {
  if (forecast === null) return null;
  return { model: forecast.model, last: forecast.timeline.last, today };
}
