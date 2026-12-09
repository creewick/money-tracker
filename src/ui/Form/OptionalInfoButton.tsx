import type { InfoHandler } from './InfoHandler';
import { InfoButton } from './InfoButton';

export function OptionalInfoButton({
  onInfo,
}: {
  onInfo?: InfoHandler | undefined;
}): React.JSX.Element | null {
  return onInfo === undefined ? null : <InfoButton onClick={onInfo} />;
}
