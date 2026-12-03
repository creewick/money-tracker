import { AccountPickerSheet } from '../../import/ui/AccountPickerSheet';
import { useAccountChooser } from '../../import/ui/useAccountChooser';
import { useStatementUpload } from '../../import/ui/useStatementUpload';
import { UploadTile } from './UploadTile';

export function StatementUpload(): React.JSX.Element {
  const { pending, chooseAccount, answer } = useAccountChooser();
  const upload = useStatementUpload(chooseAccount);
  return (
    <>
      <UploadTile onFiles={upload} />
      {pending === null ? null : <AccountPickerSheet pending={pending} onChoose={answer} />}
    </>
  );
}
