import type { CardMonth } from '../ledger/CardMonth';
import type { Ledger } from '../summary/Ledger';
import type { OperationOverrides } from './OperationOverrides';
import { overrideOperation } from './overrideOperation';

type Months = ReadonlyMap<string, CardMonth>;
type LedgerData = Pick<Ledger, 'cardMonths'>;

export function withOverrides<T extends LedgerData>(data: T, overrides: OperationOverrides): T {
  const cardMonths = new Map(
    [...data.cardMonths].map(
      ([id, months]) => [id, overrideMonths(id, months, overrides)] as const,
    ),
  );
  return { ...data, cardMonths };
}

function overrideMonths(accountId: string, months: Months, overrides: OperationOverrides): Months {
  return new Map(
    [...months].map(([month, data]) => {
      const operations = data.operations.map((o) => overrideOperation(o, accountId, overrides));
      return [month, { ...data, operations }] as const;
    }),
  );
}
