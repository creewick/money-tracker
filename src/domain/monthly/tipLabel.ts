import { yearOf } from '../dates/yearOf';
import { formatMonthName } from '../format/formatMonthName';

const FORECAST_SUFFIX = ' · прогноз';

export function tipLabel(month: string, approximate: boolean): string {
  const name = `${formatMonthName(month)} ${yearOf(month)}`;
  return approximate ? `${name}${FORECAST_SUFFIX}` : name;
}
