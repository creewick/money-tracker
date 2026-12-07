import { addDays } from '../../dates/addDays';
import { daysBetween } from '../../dates/daysBetween';
import { formatAmount } from '../../format/formatAmount';
import { formatDayMonth } from '../../format/formatDayMonth';
import { between } from '../between';
import type { Facts } from '../Facts';
import { groupSpends } from '../groupSpends';
import type { Match } from '../Match';
import type { Situation } from '../Situation';
import type { Spend } from '../Spend';

const RULES = { times: 3, recentDays: 3, monthDays: 30.4, quiet: 5, streak: 2 };

function expensiveDay({ spends, last, usualMonth }: Facts): Match | null {
  const daily = (usualMonth ?? 0) / RULES.monthDays;
  const recent = between(spends, addDays(last, 1 - RULES.recentDays), last);
  const day = groupSpends(recent, (s) => s.date)[0];
  if (day === undefined || daily <= 0 || day.sum < daily * RULES.times) return null;
  const values = { дата: formatDayMonth(day.name), сумма: formatAmount(day.sum) };
  const extra = { продавец: largestMerchant(recent, day.name), в_день: formatAmount(daily) };
  return { values: { ...values, ...extra } };
}

function largestMerchant(spends: readonly Spend[], date: string): string {
  const ofDay = spends.filter((s) => s.date === date).sort((a, b) => b.amount - a.amount);
  return ofDay[0]?.merchant ?? '';
}

function quietDays({ monthSpends, seenDays }: Facts): Match | null {
  const quiet = seenDays - new Set(monthSpends.map((s) => s.date)).size;
  if (quiet < RULES.quiet) return null;
  return { values: { число: String(quiet), дней: String(seenDays) } };
}

function quietStreak({ spends, last }: Facts): Match | null {
  const latest = spends.at(-1)?.date;
  if (latest === undefined) return null;
  const days = daysBetween(latest, last);
  if (days < RULES.streak) return null;
  return { values: { число: String(days), дата: formatDayMonth(addDays(latest, 1)) } };
}

export const daySituations: readonly Situation[] = [
  { id: 'expensive-day', weight: 40, needsFresh: true, find: expensiveDay },
  { id: 'quiet-days', weight: 28, find: quietDays },
  { id: 'quiet-streak', weight: 47, needsFresh: true, find: quietStreak },
];
