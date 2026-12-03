import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { CategoriesHero } from './CategoriesHero';
import { CategoryAmountList } from './CategoryAmountList';
import { useCategoryRows } from './useCategoryRows';

export function CategoriesContent(): React.JSX.Element {
  const data = useCategoryRows();
  if (data === null) return <Placeholder text="Трат в этом месяце пока нет" />;
  return (
    <>
      <CategoriesHero rows={data.rows} input={data.input} />
      <CategoryAmountList rows={data.rows} categories={data.input.categories} />
    </>
  );
}
