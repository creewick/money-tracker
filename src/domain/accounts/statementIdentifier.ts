import type { Statement } from '../statement/Statement';

export function statementIdentifier(statement: Statement): string | null {
  if (statement.kind === 'card') return statement.iban;
  return statement.contract ?? statement.iban;
}
