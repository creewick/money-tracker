import type { Statement } from '../domain/statement/Statement';
import { accountsState } from '../state/accountsState';
import { errorMessage } from '../state/errorMessage';
import { loadLedgerState } from '../state/loadLedgerState';
import { showToast } from '../ui/Toast/showToast';
import { toastState } from '../ui/Toast/toastState';
import type { ImportContext } from './ImportContext';
import type { ImportResult } from './ImportResult';
import { importStatement } from './importStatement';
import { importSummary } from './importSummary';
import { readStatementFile } from './readStatementFile';
import { savingMessage } from './savingMessage';

export async function importFile(file: File, context: ImportContext): Promise<void> {
  try {
    showToast(`Читаю «${file.name}»…`, true);
    const statements = await readStatementFile(file);
    for (const statement of statements) await importOne(statement, context);
  } catch (error) {
    showToast(`«${file.name}»: ${errorMessage(error)}`);
  }
}

async function importOne(statement: Statement, context: ImportContext): Promise<void> {
  showToast(savingMessage(statement), true);
  report(await importStatement(statement, context));
}

function report(result: ImportResult | null): void {
  toastState.set(null);
  if (result === null) return;
  accountsState.set(result.accounts);
  void loadLedgerState();
  showToast(importSummary(result));
}
