import type { ForecastModel } from '../forecast/ForecastModel';

export type ScheduleInput = { model: ForecastModel; last: string; today: string };
