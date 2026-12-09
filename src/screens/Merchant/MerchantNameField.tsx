import { editMerchant } from '../../domain/merchants/editMerchant';
import { updateMerchantSettings } from '../../state/updateMerchantSettings';
import { useMerchantSettings } from '../../state/useMerchantSettings';
import { InputField } from '../../ui/Form/InputField';
import type { MerchantEditorProps } from './MerchantEditorProps';

export function MerchantNameField({ merchant, original }: MerchantEditorProps): React.JSX.Element {
  const custom = useMerchantSettings().edits[merchant.key]?.name ?? '';
  const rename = (name: string): void => {
    updateMerchantSettings((settings) => editMerchant(settings, merchant.key, { name }));
  };
  return <InputField label="Название" value={custom} placeholder={original} onChange={rename} />;
}
