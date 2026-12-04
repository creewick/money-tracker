import { useMemo } from 'react';
import { useMerchants } from '../../state/useMerchants';
import type { SelectOption } from '../../ui/Form/SelectOption';

const NONE: SelectOption = { value: '', label: 'не связан' };

export function useMerchantOptions(): SelectOption[] {
  const merchants = useMerchants();
  return useMemo(() => {
    const named = merchants.map((m) => ({ value: m.key, label: m.name }));
    return [NONE, ...named.sort((a, b) => a.label.localeCompare(b.label, 'ru'))];
  }, [merchants]);
}
