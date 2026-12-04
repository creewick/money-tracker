import { formatBalanceAmount } from '../../../domain/format/formatBalanceAmount';
import { NBSP } from '../../../domain/format/NBSP';
import type { Payday } from '../../../domain/payday/Payday';

export function paydayFoot({ eveBalance }: Payday): string | undefined {
  if (eveBalance === null) return undefined;
  return `${formatBalanceAmount(eveBalance)}${NBSP}₸ в${NBSP}день${NBSP}зарплаты`;
}
