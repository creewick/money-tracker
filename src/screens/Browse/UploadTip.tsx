import { closeTips } from '../../state/closeTips';
import { useTipOpen } from '../../state/useTipOpen';
import { UploadIcon } from '../../ui/icons/UploadIcon';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import { UPLOAD_TIP } from './UPLOAD_TIP';

const close = (): void => {
  closeTips(['upload']);
};

export function UploadTip(): React.JSX.Element | null {
  if (!useTipOpen('upload')) return null;
  return <Tooltip {...UPLOAD_TIP} icon={<UploadIcon />} onClose={close} />;
}
