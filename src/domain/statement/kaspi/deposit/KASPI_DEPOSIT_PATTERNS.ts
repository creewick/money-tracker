import { KASPI_FORMATS } from '../KASPI_FORMATS';

const { date, unsignedAmount } = KASPI_FORMATS;
const SIGNED = String.raw`([+-])\s*(\d[\d\s]*,\d{2})\s*₸?`;

export const KASPI_DEPOSIT_PATTERNS = {
  marker: /По Депозиту/i,
  summary: /Краткое содержание операций/i,
  contract: /Номер договора:?\s*([A-Z]\d[\d-]*)/,
  balanceMark: new RegExp(String.raw`На Депозите ${date}:?\s+${unsignedAmount}`, 'g'),
  row: new RegExp(String.raw`^${date}\s+${SIGNED}\s+(\S+)(.*?)\s${unsignedAmount}\s*₸?$`),
  interest: /^вознаграждение/i,
} as const;
