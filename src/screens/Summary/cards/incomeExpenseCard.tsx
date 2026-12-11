import { bindScreen } from '../../../app/bindScreen';
import { gaugeHue } from '../../../charts/gaugeHue';
import { shareAngle } from '../../../charts/shareAngle';
import { monthEndVerdict } from '../../../domain/summary/monthEndVerdict';
import type { MonthTotals } from '../../../domain/summary/MonthTotals';
import type { IncomeExpenseView } from '../../IncomeExpense/IncomeExpenseView';
import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { gaugeShare } from './gaugeShare';
import { incomeExpenseArt } from './incomeExpenseArt';
import { IncomeExpenseLargeFoot } from './IncomeExpenseLargeFoot';
import { cardCellsView } from './cardCellsView';
import { IncomeExpenseNet } from './IncomeExpenseNet';
import { IncomeExpenseValue } from './IncomeExpenseValue';
import { monthProjectionOf } from './monthProjectionOf';
import { monthTotalsOf } from './monthTotalsOf';
import { monthVerdict } from './monthVerdict';
import type { SummaryInput } from './SummaryInput';

const LOOK = { title: 'Доходы и расходы', artShape: 'spaced' } as const;

export function incomeExpenseCard(input: SummaryInput): GlassCardProps {
  const totals = monthTotalsOf(input);
  const projection = monthProjectionOf(input, totals);
  const onOpen = bindScreen(input.open, { name: 'incomeExpense' });
  return { ...cardParts(input, totals, projection), onOpen };
}

function cardParts(input: SummaryInput, totals: MonthTotals, projection: MonthTotals | null) {
  const children = <IncomeExpenseValue totals={totals} />;
  const art = incomeExpenseArt(totals, projection);
  const foot = footOf(input, totals, projection);
  const hue = gaugeHue(shareAngle(gaugeShare(totals)));
  const small = { children: <IncomeExpenseNet totals={totals} /> };
  const large = largeOf(cardCellsView(input, totals, projection), foot, small);
  return { ...LOOK, hue, children, art, foot, small, large };
}

type Small = { children: React.JSX.Element };

function largeOf(view: IncomeExpenseView, verdict: string, { children }: Small) {
  const foot = <IncomeExpenseLargeFoot view={view} verdict={verdict} />;
  return { children, foot, side: true };
}

function footOf(input: SummaryInput, totals: MonthTotals, projection: MonthTotals | null): string {
  return projection === null ? monthVerdict(totals, input.today) : monthEndVerdict(projection);
}
