import { useMerchants } from '../../state/useMerchants';
import { Section } from '../../ui/Section/Section';
import { MerchantsPreview } from './MerchantsPreview';

export function MerchantsSection(): React.JSX.Element | null {
  const merchants = useMerchants();
  if (merchants.length === 0) return null;
  return (
    <Section title="Продавцы">
      <MerchantsPreview merchants={merchants} />
    </Section>
  );
}
