import { KASPI_FORMATS } from '../KASPI_FORMATS';

const { date, signedAmount } = KASPI_FORMATS;

export const KASPI_CARD_PATTERNS = {
  available: new RegExp(String.raw`^Доступно на ${date}:?\s+${signedAmount}`),
  summary: /Краткое содержание операций/i,
  rowDate: new RegExp(`^${date}$`),
  amount: new RegExp(signedAmount),
  tableEnd: /Сумма заблокирована|Раздел «Краткое/,
  bracketNote: /\(([^)]*)\)/,
} as const;
