import type { DateSpan } from '../analytics/DateSpan';
import type { EverydayModel } from './EverydayModel';
import { findRecurring } from './findRecurring';
import type { ForecastOperation } from './ForecastOperation';
import { fullMonths } from './fullMonths';
import { modelEveryday } from './modelEveryday';
import type { RecurringPayment } from './RecurringPayment';
import { splitEverydayParts } from './splitEverydayParts';

type History = EverydayModel & { recurring: RecurringPayment[] };

export function historyModel(
  ops: readonly ForecastOperation[],
  window: DateSpan,
  recent: DateSpan,
): History {
  const months = fullMonths(window);
  const recurring = findRecurring(ops, window, months);
  const parts = splitEverydayParts(ops, window, recurring);
  return { recurring, ...modelEveryday(parts, months, recent) };
}
