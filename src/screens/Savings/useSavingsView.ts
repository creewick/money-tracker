import { useMemo, useState } from 'react';
import { addMonths } from '../../domain/dates/addMonths';
import { monthOf } from '../../domain/dates/monthOf';
import type { MonthSpan } from '../../domain/monthly/MonthSpan';
import { buildSavingsBasis } from '../../domain/savings/buildSavingsBasis';
import { firstDepositMonth } from '../../domain/savings/firstDepositMonth';
import { SAVINGS_FORECAST } from '../../domain/savings/SAVINGS_FORECAST';
import { TWO_COLUMNS_QUERY } from '../../ui/TWO_COLUMNS_QUERY';
import { useMediaQuery } from '../../ui/useMediaQuery';
import { useMonthsPaging } from '../Months/useMonthsPaging';
import type { SavingsInput } from './SavingsInput';
import type { SavingsViewProps } from './SavingsViewProps';
import { useDateSelection } from './useDateSelection';

function forecastEnd(today: string): string {
  return `${addMonths(monthOf(today), SAVINGS_FORECAST.monthsAhead)}-01`;
}

type Paging = Pick<SavingsViewProps, 'pages' | 'page' | 'setPage'>;

function useSavingsPaging({ ledger, today }: SavingsInput, span: MonthSpan): Paging {
  const first = firstDepositMonth(ledger, today);
  const { pages, page, setPage } = useMonthsPaging({ first, today: forecastEnd(today) }, span);
  return { pages, page, setPage };
}

export function useSavingsView(input: SavingsInput): SavingsViewProps {
  const [span, setSpan] = useState<MonthSpan>('half');
  const paging = useSavingsPaging(input, span);
  const basis = useMemo(() => buildSavingsBasis(input.ledger, input.today), [input]);
  const selection = useDateSelection(`${span}|${paging.page}`);
  const wide = useMediaQuery(TWO_COLUMNS_QUERY);
  return { input, basis, span, setSpan, ...paging, wide, ...selection };
}
