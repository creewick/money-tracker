import { merchantDisplayName } from '../domain/merchants/merchantDisplayName';
import { merchantKey } from '../domain/merchants/merchantKey';
import { prettyMerchantName } from '../domain/merchants/prettyMerchantName';
import type { StatementOperation } from '../domain/statement/StatementOperation';
import { useMerchantSettings } from './useMerchantSettings';

export function useMerchantTitle(operation: StatementOperation): string {
  const settings = useMerchantSettings();
  const pretty = prettyMerchantName(operation.merchant);
  return merchantDisplayName(settings, merchantKey(operation), pretty);
}
