import { useMerchants } from '../../state/useMerchants';
import { Section } from '../../ui/Section/Section';
import { AllMerchantsLink } from './AllMerchantsLink';
import { MerchantsGrid } from './MerchantsGrid';
import { SHOWN_MERCHANTS } from './SHOWN_MERCHANTS';

export function MerchantsSection(): React.JSX.Element | null {
  const merchants = useMerchants();
  if (merchants.length === 0) return null;
  const all = merchants.length > SHOWN_MERCHANTS ? <AllMerchantsLink /> : null;
  return (
    <Section title="Продавцы" action={all}>
      {<MerchantsGrid merchants={merchants} />}
    </Section>
  );
}
