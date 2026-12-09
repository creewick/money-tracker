import type { Trend, TrendKind } from './Trend';

type Fake = { kind?: TrendKind; id: string; impact: number; steady?: boolean; change?: number };

export function fakeTrend({
  kind = 'spending',
  id,
  impact,
  steady = false,
  change = 0.5,
}: Fake): Trend {
  const head = { kind, categoryId: id, month: '2026-10', cutDay: 20 };
  const figures = { values: [], current: 0, usual: 0, change, steady, impact };
  return { ...head, ...figures };
}
