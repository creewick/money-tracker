import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { PaydayHeading } from './PaydayHeading';
import { PaydayHero } from './PaydayHero';
import { PaydayStats } from './PaydayStats';
import { usePayday } from './usePayday';

const TITLE = 'До зарплаты';
const NO_PAYDAY =
  'Следующей зарплаты пока не видно: добавьте регулярный платёж с категорией «Зарплата».';

export function PaydayScreen(): React.JSX.Element {
  const view = usePayday();
  if (view === null) return <Page title={TITLE}>{<Placeholder text={NO_PAYDAY} />}</Page>;
  return (
    <Page title={TITLE} aside={<PaydayHero payday={view.payday} />}>
      <PaydayHeading {...view} />
      <PaydayStats payday={view.payday} />
    </Page>
  );
}
