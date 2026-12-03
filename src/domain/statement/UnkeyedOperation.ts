import type { StatementOperation } from './StatementOperation';

export type UnkeyedOperation = Omit<StatementOperation, 'key'>;
