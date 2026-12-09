import type { MerchantEdit } from './MerchantEdit';

export function normalizeMerchantEdit({ name, showInTrends }: MerchantEdit): MerchantEdit {
  const named = name === undefined || name === '' ? {} : { name };
  return showInTrends === false ? { ...named, showInTrends } : named;
}
