import { useCallback, useState } from 'react';
import type { AccountChoice, ImportContext } from '../ImportContext';
import type { PendingChoice } from './PendingChoice';

type ChooseAccount = ImportContext['chooseAccount'];
type AccountChooser = {
  pending: PendingChoice | null;
  chooseAccount: ChooseAccount;
  answer: (choice: AccountChoice) => void;
};

export function useAccountChooser(): AccountChooser {
  const [pending, setPending] = useState<PendingChoice | null>(null);
  const chooseAccount = useCallback<ChooseAccount>((statement, candidates) => {
    return new Promise((resolve) => {
      setPending({ statement, candidates, resolve });
    });
  }, []);
  return { pending, chooseAccount, answer: answerWith(pending, setPending) };
}

function answerWith(
  pending: PendingChoice | null,
  setPending: (next: null) => void,
): (choice: AccountChoice) => void {
  return (choice) => {
    pending?.resolve(choice);
    setPending(null);
  };
}
