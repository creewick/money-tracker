import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { balanceCard } from './balanceCard';
import { categoriesCard } from './categoriesCard';
import { foodCard } from './foodCard';
import { incomeExpenseCard } from './incomeExpenseCard';
import { operationsCard } from './operationsCard';
import { paydayCard } from './paydayCard';
import { plannedCard } from './plannedCard';
import { ruleCard } from './ruleCard';
import { savingsCard } from './savingsCard';
import type { SummaryInput } from './SummaryInput';

export function summaryCards(input: SummaryInput): GlassCardProps[] {
  const cards = [balanceCard(input), operationsCard(input), incomeExpenseCard(input)];
  const planning = [paydayCard(input), plannedCard(input), ruleCard(input)];
  const more = [...planning, categoriesCard(input), foodCard(input), savingsCard(input)];
  return [...cards, ...more].filter((card) => card !== null);
}
