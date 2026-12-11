import { useState } from 'react';
import { addMonths } from '../../domain/dates/addMonths';
import { monthOf } from '../../domain/dates/monthOf';
import { SAVINGS_FORECAST } from '../../domain/savings/SAVINGS_FORECAST';
import { firstDepositMonth } from '../../domain/savings/firstDepositMonth';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import { TWO_COLUMNS_QUERY } from '../../ui/TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../../ui/useMediaQuery';
import { useMonthsPaging } from '../Months/useMonthsPaging';
import type { SavingsInput } from './SavingsInput';
import type { SavingsViewProps } from './SavingsViewProps';

function forecastEnd(today: string): string {
  return `${addMonths(monthOf(today), SAVINGS_FORECAST.monthsAhead)}-01`;
}

export function useSavingsView(input: SavingsInput): SavingsViewProps {
  const [span, setSpan] = useState<MonthSpan>('half');
  const first = firstDepositMonth(input.ledger, input.today);
  const source = { first, today: forecastEnd(input.today), open: monthOf(input.today) };
  const paging = useMonthsPaging(source, span);
  return { input, span, setSpan, ...paging, wide: useMediaQuery(TWO_COLUMNS_QUERY) };
}
