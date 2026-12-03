import { useCallback } from 'react';
import { storage } from '../../app/storage';
import type { ImportContext } from '../ImportContext';
import { importFile } from '../importFile';
import { newAccountId } from '../newAccountId';

export function useStatementUpload(
  chooseAccount: ImportContext['chooseAccount'],
): (files: readonly File[]) => void {
  return useCallback(
    (files: readonly File[]) => {
      void importFiles(files, { store: storage, chooseAccount, newId: newAccountId });
    },
    [chooseAccount],
  );
}

async function importFiles(files: readonly File[], context: ImportContext): Promise<void> {
  for (const file of files) await importFile(file, context);
}
