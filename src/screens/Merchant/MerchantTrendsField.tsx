import { editMerchant } from '../../domain/merchants/editMerchant';
import { isMerchantShownInTrends } from '../../domain/merchants/isMerchantShownInTrends';
import { updateMerchantSettings } from '../../state/updateMerchantSettings';
import { useMerchantSettings } from '../../state/useMerchantSettings';
import { SwitchField } from '../../ui/Form/SwitchField';

export function MerchantTrendsField({ merchantKey }: { merchantKey: string }): React.JSX.Element {
  const checked = isMerchantShownInTrends(useMerchantSettings(), merchantKey);
  const toggle = (showInTrends: boolean): void => {
    updateMerchantSettings((settings) => editMerchant(settings, merchantKey, { showInTrends }));
  };
  return <SwitchField label="Показывать в трендах" checked={checked} onChange={toggle} />;
}
