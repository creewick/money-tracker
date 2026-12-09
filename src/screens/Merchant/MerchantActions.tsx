import type { MerchantSummary } from '../../domain/merchants/MerchantSummary';
import { SubjectActions } from '../Subject/SubjectActions';
import { useMerchantTrendsSubject } from './useMerchantTrendsSubject';

export function MerchantActions({ merchant }: { merchant: MerchantSummary }): React.JSX.Element {
  const chip = { kind: 'merchant', id: merchant.key, label: merchant.name } as const;
  const trendsSubject = useMerchantTrendsSubject(merchant);
  return <SubjectActions chip={chip} trendsSubject={trendsSubject} />;
}
