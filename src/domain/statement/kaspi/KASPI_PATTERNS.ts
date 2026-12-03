import { KASPI_FORMATS } from './KASPI_FORMATS';

const { date } = KASPI_FORMATS;

export const KASPI_PATTERNS = {
  bank: /Kaspi/i,
  bankCodeInIban: /\bKZ\d{2}722/,
  title: /ВЫПИСКА/i,
  period: new RegExp(String.raw`за период с ${date} по ${date}`),
  iban: /\b(KZ[0-9A-Z]{18})\b/,
} as const;
