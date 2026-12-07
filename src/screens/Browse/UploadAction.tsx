import { UploadLink } from './UploadLink';
import { UploadTip } from './UploadTip';

type Props = { onFiles: (files: readonly File[]) => void };

export function UploadAction({ onFiles }: Props): React.JSX.Element {
  return (
    <>
      <UploadLink onFiles={onFiles} />
      <UploadTip />
    </>
  );
}
