import { isFreedomStatement } from '../freedom/isFreedomStatement';
import { KASPI_PATTERNS } from './KASPI_PATTERNS';

export function isKaspiStatement(text: string): boolean {
  const fromKaspi = KASPI_PATTERNS.bank.test(text) || KASPI_PATTERNS.bankCodeInIban.test(text);
  return fromKaspi && KASPI_PATTERNS.title.test(text) && !isFreedomStatement(text);
}
