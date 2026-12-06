const date = String.raw`(\d{2}\.\d{2}\.\d{4})`;
const money = String.raw`(-?[\d,]+\.\d{2})`;

export const FREEDOM_CARD_PATTERNS = {
  period: new RegExp(String.raw`за период с ${date} по ${date}`),
  issued: new RegExp(String.raw`Дата:\s*${date}`),
  tengeAccount: new RegExp(String.raw`(KZ[0-9A-Z]{18})\s+KZT\s+${money}`),
  rowDate: new RegExp(`^${date}$`),
  amount: /^([+-])\s*([\d,]+\.\d{2})/,
  currency: /^[A-Z]{3}$/,
  refundPrefix: /^Возврат\.\s*Отмена покупки\s*/,
} as const;
