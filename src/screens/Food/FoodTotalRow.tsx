import { linesTotal } from '../../domain/food/linesTotal';
import { RuleFigures } from '../Rule/RuleFigures';
import styles from '../Rule/Rule.module.css';
import { FoodBar } from './FoodBar';
import { foodFigures } from './foodFigures';
import { foodFill } from './foodFill';
import type { FoodListProps } from './FoodListProps';
import { FoodTotalName } from './FoodTotalName';

type Props = Pick<FoodListProps, 'list' | 'base'> & { onToggle: () => void };

export function FoodTotalRow({ list, base, onToggle }: Props): React.JSX.Element {
  const amount = linesTotal(list.lines);
  return (
    <button type="button" className={styles.row} data-total="true" onClick={onToggle}>
      <FoodTotalName title={list.title} />
      <RuleFigures {...foodFigures(amount, base)} />
      <FoodBar color={list.tint} fill={foodFill(amount, base)} />
    </button>
  );
}
