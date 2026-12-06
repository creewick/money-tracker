import { Page } from '../../ui/Page/Page';
import { DataSection } from './DataSection';
import { PasscodeSection } from './PasscodeSection';
import { SummarySection } from './SummarySection';

export function SettingsScreen(): React.JSX.Element {
  return (
    <Page title="Настройки">
      <PasscodeSection />
      <SummarySection />
      <DataSection />
    </Page>
  );
}
