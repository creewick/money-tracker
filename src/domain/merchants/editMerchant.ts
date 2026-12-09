import type { MerchantEdit } from './MerchantEdit';
import type { MerchantSettings } from './MerchantSettings';
import { normalizeMerchantEdit } from './normalizeMerchantEdit';

type Entry = [key: string, edit: MerchantEdit];

export function editMerchant(
  settings: MerchantSettings,
  key: string,
  edit: MerchantEdit,
): MerchantSettings {
  const merged = normalizeMerchantEdit({ ...settings.edits[key], ...edit });
  const others: Entry[] = Object.entries(settings.edits).filter(([other]) => other !== key);
  const kept: Entry[] = Object.keys(merged).length === 0 ? others : [...others, [key, merged]];
  return { edits: Object.fromEntries(kept) };
}
