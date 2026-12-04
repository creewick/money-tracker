import type { BalanceTimeline } from '../balance/BalanceTimeline';
import type { ForecastOperation } from '../forecast/ForecastOperation';
import type { ScheduleInput } from '../plans/ScheduleInput';

export type PaydayInput = {
  schedule: ScheduleInput;
  timeline: BalanceTimeline;
  operations: readonly ForecastOperation[];
};
