import type { Account } from '../accounts/Account';
import type { Ledger } from '../summary/Ledger';

const account = (id: string, kind: Account['kind']): Account => ({
  id,
  kind,
  bank: 'freedom',
  name: id,
  color: 'green',
  icon: 'wallet',
  identifier: `KZ00TEST${id}`,
  inBudget: true,
  balance: null,
});

export const ledger: Ledger = {
  accounts: [account('card', 'card'), account('saving', 'deposit')],
  cardMonths: new Map([
    [
      'card',
      new Map([
        [
          '2030-03',
          {
            operations: [],
            balances: [
              { date: '2030-03-01', value: -400 },
              { date: '2030-03-05', value: 100 },
            ],
            sources: [{ from: '2030-03-01', to: '2030-03-31', opening: null, closing: 100 }],
          },
        ],
      ]),
    ],
  ]),
  deposits: new Map([
    [
      'saving',
      {
        balances: [],
        interest: [],
        topUps: [
          { date: '2030-03-03', value: 500 },
          { date: '2030-04-03', value: 900 },
        ],
      },
    ],
  ]),
};
