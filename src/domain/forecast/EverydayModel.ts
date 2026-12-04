import type { ForecastModel } from './ForecastModel';

export type EverydayModel = Omit<ForecastModel, 'recurring' | 'plans'>;
