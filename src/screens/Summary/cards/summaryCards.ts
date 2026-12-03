import type { GlassCardProps } from '../../../ui/GlassCard/GlassCardProps';
import { balanceCard } from './balanceCard';
import { categoriesCard } from './categoriesCard';
import { incomeExpenseCard } from './incomeExpenseCard';
import { operationsCard } from './operationsCard';
import { savingsCard } from './savingsCard';
import type { SummaryInput } from './SummaryInput';

export function summaryCards(input: SummaryInput): GlassCardProps[] {
  const cards = [balanceCard(input.ledger), operationsCard(input), incomeExpenseCard(input)];
  return [...cards, categoriesCard(input), savingsCard(input)].filter((card) => card !== null);
}
