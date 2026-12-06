export const FREEDOM_PATTERNS = {
  bank: /Фридом Банк|bankffin\.kz/i,
  cardTitle: /^Выписка по карте/m,
  depositTitle: /^Выписка по депозиту/m,
  period: /за период с (\d{2}\.\d{2}\.\d{4}) по (\d{2}\.\d{2}\.\d{4})/,
} as const;
