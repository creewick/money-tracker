import type { DemoOccasionalRow } from './DemoOccasionalRow';

export const DEMO_OCCASIONAL_ROWS: readonly DemoOccasionalRow[] = [
  { evenMonths: false, day: 2, amount: -9_000, merchant: 'Ресторан' },
  { evenMonths: false, day: 4, amount: -18_000, merchant: 'Uniqlo' },
  { evenMonths: false, day: 6, amount: -4_200, merchant: 'Аптека' },
  { evenMonths: false, day: 7, amount: -5_400, merchant: 'ИП Пример' },
  { evenMonths: false, day: 21, amount: -10_000, type: 'cash', merchant: 'Банкомат' },
  { evenMonths: true, day: 11, amount: -17_000, merchant: 'Wildberries' },
  { evenMonths: true, day: 16, amount: -8_000, merchant: 'Kinopark' },
  { evenMonths: true, day: 18, amount: -10_000, type: 'transfer', merchant: 'Перевод другу' },
  { evenMonths: true, day: 25, amount: -14_000, merchant: 'Galmart' },
];
