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
  freedom: {
    name: 'Фридом Банк',
    accounts: {
      card: {
        typeName: 'Карта Фридом',
        defaults: { name: 'Фридом', color: 'green', icon: 'wallet' },
      },
      deposit: {
        typeName: 'Фридом Депозит',
        defaults: { name: 'Депозит Фридом', color: 'teal', icon: 'piggy-bank' },
      },
    },
  },
};
