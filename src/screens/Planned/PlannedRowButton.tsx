import { useCategoryOf } from '../../state/useCategoryOf';
import { IconChip } from '../../ui/IconChip/IconChip';
import { PlannedAmount } from './PlannedAmount';
import type { PlannedRowProps } from './PlannedRowProps';
import { PlannedRowText } from './PlannedRowText';
import styles from './Planned.module.css';

export function PlannedRowButton(props: PlannedRowProps): React.JSX.Element {
  const { color, icon } = useCategoryOf(props.categoryId);
  const chip = <IconChip key="c" color={color} icon={icon} solid />;
  const text = <PlannedRowText key="t" name={props.name} note={props.note} />;
  const amount = <PlannedAmount key="a" amount={props.amount} approximate={props.approximate} />;
  const button = { type: 'button', className: styles.rowButton, onClick: props.onClick } as const;
  return <button {...button}>{[chip, text, amount]}</button>;
}
