import { CategorySection } from './CategorySection';

export function CategoriesSections(): React.JSX.Element {
  return (
    <>
      <CategorySection kind="expense" title="Расходы" />
      <CategorySection kind="income" title="Доходы" />
    </>
  );
}
