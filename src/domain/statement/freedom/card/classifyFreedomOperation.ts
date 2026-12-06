import type { OperationType } from '../../OperationType';

const OWN_TRANSFER =
  /Между своими счетами|Перевод валюты Freedom|Перевод вклада по Договору|Прием вклада по договору/i;
const LOAN_REPAYMENT = /по договору займа/i;

const BY_OPERATION: readonly (readonly [string, OperationType])[] = [
  ['Покупка', 'buy'],
  ['Сумма в обработке', 'buy'],
  ['Платеж по кредиту', 'credit'],
  ['Погашение', 'credit'],
  ['Платеж', 'buy'],
  ['Пополнение', 'topup'],
  ['Перевод', 'transfer'],
  ['Снятие', 'cash'],
];

type Described = { operation: string; details: string; amount: number };

export function classifyFreedomOperation({ operation, details, amount }: Described): OperationType {
  if (OWN_TRANSFER.test(details)) return amount < 0 ? 'own_out' : 'own_in';
  if (LOAN_REPAYMENT.test(details)) return 'credit';
  return BY_OPERATION.find(([name]) => operation.startsWith(name))?.[1] ?? 'other';
}
