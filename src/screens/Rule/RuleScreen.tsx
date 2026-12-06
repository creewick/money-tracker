import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { useCategoriesData } from '../Categories/useCategoriesData';
import { RuleMonths } from './RuleMonths';

export function RuleScreen(): React.JSX.Element {
  const data = useCategoriesData();
  if (data !== null) return <RuleMonths data={data} />;
  return <Page title="50/30/20">{<Placeholder text="Выписок пока нет" />}</Page>;
}
