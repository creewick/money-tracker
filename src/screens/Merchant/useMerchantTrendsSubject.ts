import { isShownInTrends } from '../../domain/categories/isShownInTrends';
import { isMerchantShownInTrends } from '../../domain/merchants/isMerchantShownInTrends';
import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { merchantSubject } from '../../domain/trends/merchantSubject';
import { useCategories } from '../../state/useCategories';
import { useMerchantSettings } from '../../state/useMerchantSettings';

export function useMerchantTrendsSubject({ key, categoryId }: MerchantSummary): string | null {
  const settings = useMerchantSettings();
  const category = useCategories().find((c) => c.id === categoryId);
  const shown = isMerchantShownInTrends(settings, key) && category !== undefined;
  return shown && isShownInTrends(category) ? merchantSubject(key) : null;
}
