import { useState } from 'react';
import { PasscodePad } from './PasscodePad';
import { setupPadProps } from './setupPadProps';
import type { SetupStep } from './SetupStep';
import type { SetupTitles } from './SetupTitles';

type Props = { titles: SetupTitles; onDone: (code: string) => Promise<void> };

const START: SetupStep = { first: null, mismatch: false };

export function PasscodeSetup({ titles, onDone }: Props): React.JSX.Element {
  const [step, setStep] = useState(START);
  const pad = setupPadProps({ step, setStep, titles, onDone });
  return <PasscodePad key={step.first ?? 'create'} {...pad} />;
}
