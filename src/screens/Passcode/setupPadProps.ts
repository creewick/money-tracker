import { hapticNotify } from '../../telegram/hapticNotify';
import type { PasscodePadProps } from './PasscodePadProps';
import { MISMATCH_MESSAGE } from './SETUP_TITLES';
import type { SetupStep } from './SetupStep';
import type { SetupTitles } from './SetupTitles';

export type SetupFlow = {
  step: SetupStep;
  setStep: (step: SetupStep) => void;
  titles: SetupTitles;
  onDone: (code: string) => Promise<void>;
};

export function setupPadProps(flow: SetupFlow): PasscodePadProps {
  const { step, titles } = flow;
  if (step.first === null) return createPad(flow);
  return { title: titles.repeat, message: null, onSubmit: repeatChecker(flow, step.first) };
}

function createPad({ step, setStep, titles }: SetupFlow): PasscodePadProps {
  const message = step.mismatch ? MISMATCH_MESSAGE : titles.intro;
  const onSubmit = (code: string): Promise<boolean> => {
    setStep({ first: code, mismatch: false });
    return Promise.resolve(true);
  };
  return { title: titles.create, message, onSubmit };
}

function repeatChecker({ setStep, onDone }: SetupFlow, first: string) {
  return async (code: string): Promise<boolean> => {
    if (code === first) await onDone(code);
    else {
      hapticNotify('error');
      setStep({ first: null, mismatch: true });
    }
    return true;
  };
}
