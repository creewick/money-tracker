import { accountsState } from '../state/accountsState';
import { loadLedgerState } from '../state/loadLedgerState';
import { errorMessage } from '../state/errorMessage';
import { showToast } from '../ui/Toast/showToast';
import { toastState } from '../ui/Toast/toastState';
import type { ImportContext } from './ImportContext';
import type { ImportResult } from './ImportResult';
import { importStatement } from './importStatement';
import { importSummary } from './importSummary';
import { readStatementFile } from './readStatementFile';

export async function importFile(file: File, context: ImportContext): Promise<void> {
  try {
    showToast(`Читаю «${file.name}»…`, true);
    report(await importStatement(await readStatementFile(file), context));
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
