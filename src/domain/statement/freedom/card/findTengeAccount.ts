import { FREEDOM_CARD_PATTERNS } from './FREEDOM_CARD_PATTERNS';
import { parseFreedomAmount } from './parseFreedomAmount';
import type { TengeAccount } from './TengeAccount';

export function findTengeAccount(text: string): TengeAccount | null {
  const [, iban, balance] = FREEDOM_CARD_PATTERNS.tengeAccount.exec(text) ?? [];
  if (iban === undefined || balance === undefined) return null;
  const negative = balance.startsWith('-');
  return { iban, balance: parseFreedomAmount(negative ? '-' : '+', balance.replace('-', '')) };
}
