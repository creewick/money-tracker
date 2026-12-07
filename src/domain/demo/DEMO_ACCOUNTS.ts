import type { Account } from '../accounts/Account';

export const DEMO_ACCOUNTS: { card: Account; deposit: Account } = {
  card: {
    id: 'demo-card',
    kind: 'card',
    bank: 'kaspi',
    name: 'Карта',
    identifier: null,
    inBudget: true,
    color: 'red',
    icon: 'wallet',
    balance: null,
  },
  deposit: {
    id: 'demo-deposit',
    kind: 'deposit',
    bank: 'kaspi',
    name: 'Депозит',
    identifier: null,
    inBudget: false,
    color: 'green',
    icon: 'piggy-bank',
    balance: null,
  },
};
