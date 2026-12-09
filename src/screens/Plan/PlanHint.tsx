import type { Plan } from '../../domain/plans/Plan';
import { InfoIcon } from '../../ui/icons/InfoIcon';
import { Tooltip } from '../../ui/Tooltip/Tooltip';
import type { PlanOption } from './PlanOption';

type Props = { option: PlanOption; plan: Plan; open: boolean; onClose: () => void };

export function PlanHint({ option, plan, open, onClose }: Props): React.JSX.Element | null {
  if (!open) return null;
  const text = option.hint(plan);
  return <Tooltip {...{ text, onClose }} title={option.title} icon={<InfoIcon />} />;
}
