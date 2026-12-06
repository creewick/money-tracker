import { useAccountChooser } from './useAccountChooser';
import { useStatementUpload } from './useStatementUpload';

export function useStatementImport(): ReturnType<typeof useAccountChooser> & {
  upload: ReturnType<typeof useStatementUpload>;
} {
  const chooser = useAccountChooser();
  return { ...chooser, upload: useStatementUpload(chooser.chooseAccount) };
}
