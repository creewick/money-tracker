import { useState } from 'react';
import { monthOf } from '../../domain/dates/monthOf';
import { Page } from '../../ui/Page/Page';
import type { CategoriesData } from '../Categories/CategoriesData';
import { RuleBody } from './RuleBody';
import { RuleSwiper } from './RuleSwiper';

export function RuleMonths({ data }: { data: CategoriesData }): React.JSX.Element {
  const [month, setMonth] = useState(() => monthOf(data.today));
  const aside = <RuleSwiper data={data} month={month} onMonth={setMonth} />;
  return (
    <Page title="50/30/20" aside={aside}>
      <RuleBody data={data} month={month} />
    </Page>
  );
}
