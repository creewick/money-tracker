import type { DatedValue } from '../dates/DatedValue';
import type { CardStatement } from '../statement/CardStatement';
import type { CardMonth } from './CardMonth';
import { dailyBalances } from './dailyBalances';
import { EMPTY_CARD_MONTH } from './EMPTY_CARD_MONTH';
import { mergeCardMonth } from './mergeCardMonth';
import { monthsBetween } from './monthsBetween';

type Months = ReadonlyMap<string, CardMonth>;

export function mergeCardStatement(
  months: Months,
  statement: CardStatement,
): Map<string, CardMonth> {
  const balances = dailyBalances(statement);
  const merged = monthsBetween(statement.from, statement.to).map((month) =>
    mergedEntry({ month, months, statement, balances }),
  );
  return new Map(merged);
}

type EntryInput = {
  month: string;
  months: Months;
  statement: CardStatement;
  balances: readonly DatedValue[];
};

function mergedEntry({ month, months, statement, balances }: EntryInput): [string, CardMonth] {
  const current = months.get(month) ?? EMPTY_CARD_MONTH;
  return [month, mergeCardMonth(month, { current, statement, balances })];
}
