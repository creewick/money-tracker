import { FREEDOM_PATTERNS } from './FREEDOM_PATTERNS';

export function isFreedomStatement(text: string): boolean {
  return FREEDOM_PATTERNS.bank.test(text);
}
