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
    const statement = await readStatementFile(file);
    showToast(savingMessage(statement), true);
    report(await importStatement(statement, context));
  } catch (error) {
    showToast(`«${file.name}»: ${errorMessage(error)}`);
  }
}

function report(result: ImportResult | null): void {
  toastState.set(null);
  if (result === null) return;
  accountsState.set(result.accounts);
  void loadLedgerState();
  showToast(importSummary(result));
}
