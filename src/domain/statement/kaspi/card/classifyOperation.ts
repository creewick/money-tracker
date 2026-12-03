import type { OperationType } from '../../OperationType';

const PREFIXES: readonly (readonly [string, OperationType])[] = [
  ['поступление', 'own_in'],
  ['перевод на свой', 'own_out'],
  ['перевод', 'transfer'],
  ['пополнение', 'topup'],
  ['покупка', 'buy'],
  ['снятие', 'cash'],
  ['зачисление', 'credit'],
];

export function classifyOperation(operation: string): OperationType {
  const lower = operation.toLowerCase();
  return PREFIXES.find(([prefix]) => lower.startsWith(prefix))?.[1] ?? 'other';
}
