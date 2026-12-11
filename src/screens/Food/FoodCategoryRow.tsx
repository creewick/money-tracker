import type { Category } from '../../domain/categories/Category';
import type { FoodLine } from '../../domain/food/FoodLine';
import { bindArg } from '../../ui/bindArg';
import { IconChip } from '../../ui/IconChip/IconChip';
import { paletteCss } from '../../ui/paletteCss';
import { RuleFigures } from '../Rule/RuleFigures';
import styles from '../Rule/Rule.module.css';
import { FoodBar } from './FoodBar';
import { foodFigures } from './foodFigures';
import { foodFill } from './foodFill';
import type { FoodScaleData } from './FoodScaleData';

type Props = {
  line: FoodLine;
  category: Category;
  scale: FoodScaleData;
  onOpen: (category: Category) => void;
};

export function FoodCategoryRow({ line, category, scale, onOpen }: Props): React.JSX.Element {
  return (
    <button type="button" className={styles.row} onClick={bindArg(onOpen, category)}>
      <IconChip color={category.color} icon={category.icon} solid />
      <span className={styles.name}>{category.name}</span>
      <RuleFigures {...foodFigures(line.amount, scale.base)} />
      <FoodBar color={paletteCss(category.color)} fill={foodFill(line.amount, scale.top)} />
    </button>
  );
}
