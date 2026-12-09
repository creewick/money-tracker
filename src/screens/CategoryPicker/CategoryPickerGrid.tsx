import { CategoryGrid } from '../../ui/CategoryGrid/CategoryGrid';
import { useSwitch } from '../../ui/useSwitch';
import { CategoryPickerSheet } from './CategoryPickerSheet';
import { usePickerGridProps } from './usePickerGridProps';

type Props = { currentId: string; amount: number; onSelect: (id: string) => void };

export function CategoryPickerGrid(props: Props): React.JSX.Element {
  const sheet = useSwitch();
  const { currentId, amount } = props;
  return (
    <>
      <CategoryGrid {...usePickerGridProps(props, sheet.show)} />
      <CategoryPickerSheet {...{ currentId, amount }} open={sheet.on} onClose={sheet.hide} />
    </>
  );
}
