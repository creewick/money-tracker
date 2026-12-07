import type { DatedValue } from '../dates/DatedValue';
import { monthOf } from '../dates/monthOf';
import type { CardStatement } from '../statement/CardStatement';
import type { CardMonth } from './CardMonth';
import { replaceWithin } from './replaceWithin';
import type { StatementSource } from './StatementSource';

type MonthInput = { current: CardMonth; statement: CardStatement; balances: readonly DatedValue[] };

export function mergeCardMonth(
  month: string,
  { current, statement, balances }: MonthInput,
): CardMonth {
  const freshOperations = inMonth(statement.operations, month);
  const kept = [...current.operations].reverse();
  const operations = replaceWithin(kept, freshOperations, statement).reverse();
  const merged = replaceWithin(current.balances, inMonth(balances, month), statement);
  return { operations, balances: merged, sources: mergeSources(current.sources, statement) };
}

function inMonth<T extends { date: string }>(items: readonly T[], month: string): T[] {
  return items.filter((item) => monthOf(item.date) === month);
}

function mergeSources(
  current: readonly StatementSource[],
  statement: CardStatement,
): StatementSource[] {
  const { from, to, opening, closing } = statement;
  const kept = current.filter((source) => source.from < from || source.to > to);
  return [...kept, { from, to, opening, closing }].sort((a, b) => a.from.localeCompare(b.from));
}
