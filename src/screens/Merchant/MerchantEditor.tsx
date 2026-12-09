import { MerchantActions } from './MerchantActions';
import type { MerchantEditorProps } from './MerchantEditorProps';
import { MerchantFields } from './MerchantFields';

export function MerchantEditor(props: MerchantEditorProps): React.JSX.Element {
  return (
    <>
      <MerchantFields {...props} />
      <MerchantActions merchant={props.merchant} />
    </>
  );
}
