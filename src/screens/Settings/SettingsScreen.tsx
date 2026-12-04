import { Page } from '../../ui/Page/Page';
import { DataSection } from './DataSection';
import { PasscodeSection } from './PasscodeSection';

export function SettingsScreen(): React.JSX.Element {
  return (
    <Page title="Настройки">
      <PasscodeSection />
      <DataSection />
    </Page>
  );
}
