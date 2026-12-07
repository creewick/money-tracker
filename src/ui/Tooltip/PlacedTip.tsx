import { bindShortWords } from '../../domain/overview/bindShortWords';
import type { TipId } from '../../domain/tips/TipId';
import { closeTips } from '../../state/closeTips';
import { bindArg } from '../bindArg';
import { FilledIcon } from '../FilledIcon/FilledIcon';
import type { IconName } from '../icons/IconName';
import { Tooltip } from './Tooltip';

type Props = { id: TipId; place: string | undefined; icon: IconName; title: string; text: string };

export function PlacedTip({ id, place, icon, title, text }: Props): React.JSX.Element {
  const words = { title: bindShortWords(title), text, onClose: bindArg(closeTips, [id]) };
  return (
    <div className={place}>
      <Tooltip {...words} icon={<FilledIcon name={icon} />} />
    </div>
  );
}
