import { FormGroup } from '../../ui/Form/FormGroup';
import type { PlanOption } from './PlanOption';
import { PlanHint } from './PlanHint';
import type { PlanSectionProps } from './PlanSectionProps';
import { useHintAnchor } from './useHintAnchor';
import styles from './PlanOptionGroup.module.css';

type Props = PlanSectionProps & { option: PlanOption };

export function PlanOptionGroup({ option, ...props }: Props): React.JSX.Element {
  const { anchor, onInfo, close, frame } = useHintAnchor();
  return (
    <div className={styles.group} {...frame}>
      <FormGroup>{<option.Field {...props} onInfo={onInfo} />}</FormGroup>
      <PlanHint {...{ option, plan: props.plan, open: anchor !== null }} onClose={close} />
    </div>
  );
}
