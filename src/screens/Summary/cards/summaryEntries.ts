import type { SummaryEntry } from '../SummaryEntry';
import { balanceCard } from './balanceCard';
import { categoriesCard } from './categoriesCard';
import { debtsCard } from './debtsCard';
import { foodCard } from './foodCard';
import { incomeExpenseCard } from './incomeExpenseCard';
import { operationsCard } from './operationsCard';
import { paydayCard } from './paydayCard';
import { plannedCard } from './plannedCard';
import { ruleCard } from './ruleCard';
import { savingsCard } from './savingsCard';
import type { SummaryInput } from './SummaryInput';

function mainEntries(input: SummaryInput): SummaryEntry[] {
  return [
    { id: 'balance', card: balanceCard(input) },
    { id: 'operations', card: operationsCard(input) },
    { id: 'incomeExpense', card: incomeExpenseCard(input) },
    { id: 'payday', card: paydayCard(input) },
    { id: 'planned', card: plannedCard(input) },
  ];
}

export function summaryEntries(input: SummaryInput): SummaryEntry[] {
  return [
    ...mainEntries(input),
    { id: 'rule', card: ruleCard(input) },
    { id: 'categories', card: categoriesCard(input) },
    { id: 'food', card: foodCard(input) },
    { id: 'savings', card: savingsCard(input) },
    { id: 'debts', card: debtsCard(input) },
  ];
}
