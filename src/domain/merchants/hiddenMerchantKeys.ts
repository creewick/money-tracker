import type { MerchantSettings } from './MerchantSettings';

export function hiddenMerchantKeys({ edits }: MerchantSettings): ReadonlySet<string> {
  const hidden = Object.entries(edits).filter(([, edit]) => edit.showInTrends === false);
  return new Set(hidden.map(([key]) => key));
}
