import { habitPurchases } from './habitPurchases';
import { habitTrends } from './habitTrends';
import { merchantSubject } from './merchantSubject';
import type { Purchase } from './Purchase';
import { spendingTrends } from './spendingTrends';
import type { Trend } from './Trend';
import { TRENDS } from './TRENDS';
import type { TrendSources } from './TrendSources';

export function merchantTrends({ purchases, frame, regular }: TrendSources): Trend[] {
  const own = habitPurchases(purchases, regular).map(byMerchant);
  const found = [
    ...spendingTrends({ purchases: own, expenses: own }, frame),
    ...habitTrends(own, frame, new Set()),
  ];
  return found.filter((trend) => trend.categoryId !== TRENDS.total);
}

function byMerchant(purchase: Purchase): Purchase {
  return { ...purchase, categoryId: merchantSubject(purchase.record.merchantKey) };
}
