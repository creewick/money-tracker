import type { ColumnItem } from '../../../ui/Columns/ColumnItem';
import { ColumnRows } from '../../../ui/Columns/ColumnRows';
import { FoodCardTotal } from './FoodCardTotal';

type Props = { total: number; items: readonly ColumnItem[] };

export function FoodCardBody({ total, items }: Props): React.JSX.Element {
  return (
    <>
      <FoodCardTotal total={total} />
      <ColumnRows items={items} />
    </>
  );
}
