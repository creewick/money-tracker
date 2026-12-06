import { useStatementImport } from '../../import/ui/useStatementImport';
import { AccountChoice } from '../Browse/AccountChoice';
import { UploadLabel } from './UploadLabel';

export function UploadStatementButton(): React.JSX.Element {
  const { pending, answer, upload } = useStatementImport();
  return (
    <>
      <UploadLabel onFiles={upload} />
      <AccountChoice pending={pending} onChoose={answer} />
    </>
  );
}
