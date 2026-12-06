import type { ReactNode } from 'react';
import { useStatementImport } from '../../import/ui/useStatementImport';
import { AccountChoice } from './AccountChoice';
import { UploadSection } from './UploadSection';

export function StatementUploadSection({ children }: { children: ReactNode }): React.JSX.Element {
  const { pending, answer, upload } = useStatementImport();
  return (
    <>
      <UploadSection onFiles={upload}>{children}</UploadSection>
      <AccountChoice pending={pending} onChoose={answer} />
    </>
  );
}
