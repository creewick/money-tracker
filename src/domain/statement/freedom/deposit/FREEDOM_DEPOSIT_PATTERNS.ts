export const FREEDOM_DEPOSIT_PATTERNS = {
  account: /Номер счета:\s*(KZ[0-9A-Z]{18})/,
  opening: /Остаток на начало периода:\s*(-?[\d\s]+\.\d{2})/,
  closing: /Остаток на конец месяца:\s*(-?[\d\s]+\.\d{2})/,
  rowDate: /^\d{2}\.\d{2}\.\d{4}$/,
  amount: /^-?\d[\d\s]*,\d{2}\s*₸$/,
  topUp: /Прием вклада/,
  interest: /Выплата процентов/,
} as const;
