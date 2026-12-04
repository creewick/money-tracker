import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { balanceCard } from './balanceCard';
import { categoriesCard } from './categoriesCard';
import { incomeExpenseCard } from './incomeExpenseCard';
import { operationsCard } from './operationsCard';
import { paydayCard } from './paydayCard';
import { plannedCard } from './plannedCard';
import { savingsCard } from './savingsCard';
import type { SummaryInput } from './SummaryInput';

export function summaryCards(input: SummaryInput): GlassCardProps[] {
  const cards = [balanceCard(input), operationsCard(input), incomeExpenseCard(input)];
  const more = [paydayCard(input), plannedCard(input), categoriesCard(input), savingsCard(input)];
  return [...cards, ...more].filter((card) => card !== null);
}
