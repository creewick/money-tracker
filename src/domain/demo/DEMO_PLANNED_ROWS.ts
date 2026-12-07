import type { DemoPlannedRow } from './DemoPlannedRow';

export const DEMO_PLANNED_ROWS: readonly DemoPlannedRow[] = [
  {
    name: 'Зарплата',
    categoryId: 'salary',
    day: 1,
    amount: 450_000,
    type: 'topup',
    merchant: 'Зарплата',
  },
  { name: 'Аренда', categoryId: 'home', day: 1, amount: -120_000, merchant: 'Dream Home' },
  { name: 'Коммунальные услуги', categoryId: 'home', day: 20, amount: -18_000, merchant: 'Алсеко' },
  {
    name: 'Claude Code',
    categoryId: 'subscriptions',
    day: 12,
    amount: -10_500,
    merchant: 'Anthropic',
  },
  {
    name: 'Интернет',
    categoryId: 'subscriptions',
    day: 15,
    amount: -8_000,
    merchant: 'Kazakhtelecom',
  },
  { name: 'Телефон', categoryId: 'subscriptions', day: 25, amount: -5_000, merchant: 'Beeline' },
];
