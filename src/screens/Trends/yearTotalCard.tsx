import { bindScreen } from '../../app/bindScreen';
import { expensesChange } from '../../domain/year/expensesChange';
import type { GlassCardProps } from '../../ui/GlassCard/GlassCardProps';
import { YEAR_LOOKS } from '../Year/YEAR_LOOKS';
import type { YearShiftSource } from './YearShiftSource';
import { YearTotalBody } from './YearTotalBody';
import { yearTotalsPair } from './yearTotalsPair';

type Flow = 'expense' | 'income';

const SUBJECTS = { expense: 'Расходы', income: 'Доходы' } as const;
const LOOKS = { expense: YEAR_LOOKS.expenses, income: YEAR_LOOKS.income } as const;
const TOPICS = { expense: 'expenses', income: 'income' } as const;

export function yearTotalCard(flow: Flow, { data, ctx }: YearShiftSource): GlassCardProps[] {
  const pair = yearTotalsPair(data, flow);
  if (expensesChange(pair.now, pair.before) === null) return [];
  const onOpen = bindScreen(ctx.open, { name: 'yearTopic', topic: TOPICS[flow], year: data.year });
  const children = <YearTotalBody subject={SUBJECTS[flow]} pair={pair} year={data.year} />;
  return [{ ...LOOKS[flow], tinted: true, artShape: 'none', children, onOpen }];
}
