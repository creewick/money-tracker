import type { ForecastModel } from '../forecast/ForecastModel';
import type { Ledger } from '../summary/Ledger';

export type BalanceTimelineInput = { ledger: Ledger; model: ForecastModel; end: string };
