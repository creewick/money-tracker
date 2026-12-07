const date = String.raw`(\d{2}\.\d{2}\.\d{4})`;
const money = String.raw`(-?[\d,]+\.\d{2})`;

export const FREEDOM_CARD_PATTERNS = {
  issued: new RegExp(String.raw`Дата:\s*${date}`),
  tengeAccount: new RegExp(String.raw`(KZ[0-9A-Z]{18})\s+KZT\s+${money}`),
  rowDate: new RegExp(`^${date}$`),
  amount: /^([+-])\s*([\d,]+\.\d{2})/,
  currency: /^[A-Z]{3}$/,
  purchaseTotal: /^Покупка (-?[\d,]+\.\d{2})\s*₸/m,
  refundPrefix: /^Возврат\.\s*Отмена покупки\s*/,
} as const;
