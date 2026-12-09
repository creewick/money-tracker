import { useMerchants } from '../../state/useMerchants';
import { useMerchantSummaries } from '../../state/useMerchantSummaries';
import { Page } from '../../ui/Page/Page';
import { Placeholder } from '../../ui/Placeholder/Placeholder';
import { MerchantEditor } from './MerchantEditor';

export function MerchantScreen({ merchantKey }: { merchantKey: string }): React.JSX.Element {
  const merchant = useMerchants().find((m) => m.key === merchantKey);
  const original = useMerchantSummaries().find((m) => m.key === merchantKey)?.name ?? '';
  if (merchant === undefined) {
    return <Page title="Продавец">{<Placeholder text="Продавец не найден" />}</Page>;
  }
  return (
    <Page title={merchant.name}>{<MerchantEditor merchant={merchant} original={original} />}</Page>
  );
}
