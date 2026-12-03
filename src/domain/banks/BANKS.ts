import type { Bank } from './Bank';
import type { BankId } from './BankId';

export const BANKS: Record<BankId, Bank> = {
  kaspi: {
    name: 'Kaspi Bank',
    accounts: {
      card: {
        typeName: 'Kaspi Gold',
        defaults: { name: 'Kaspi Gold', color: 'red', icon: 'wallet' },
      },
      deposit: {
        typeName: 'Kaspi Депозит',
        defaults: { name: 'Депозит', color: 'emerald', icon: 'piggy-bank' },
      },
    },
  },
};
