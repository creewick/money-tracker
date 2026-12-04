import { findPayday } from '../../../domain/payday/findPayday';
import type { Payday } from '../../../domain/payday/Payday';
import { paydayInputOf } from '../../../domain/payday/paydayInputOf';
import type { SummaryInput } from './SummaryInput';

export function paydayOfSummary({ forecast, today }: SummaryInput): Payday | null {
  return forecast === null ? null : findPayday(paydayInputOf(forecast, today));
}
