import { categoryLookup } from '../../../ui/categoryLookup';
import { IconChip } from '../../../ui/IconChip/IconChip';

const UNKNOWN = categoryLookup([])('none');

export function UnknownChip(): React.JSX.Element {
  return <IconChip color={UNKNOWN.color} icon={UNKNOWN.icon} solid large />;
}
