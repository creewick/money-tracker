import { Page } from '../../ui/Page/Page';
import type { YearData } from '../Year/YearData';
import { YearMerchantsBody } from './YearMerchantsBody';
import { YearMerchantsHero } from './YearMerchantsHero';

export function YearMerchantsPage({ data }: { data: YearData }): React.JSX.Element {
  return (
    <Page title="Продавцы" aside={<YearMerchantsHero data={data} />}>
      <YearMerchantsBody data={data} />
    </Page>
  );
}
