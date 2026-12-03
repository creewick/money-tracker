import type { ChangeEvent } from 'react';

export function onValue(
  handler: (value: string) => void,
): (event: ChangeEvent<HTMLInputElement>) => void {
  return (event) => {
    handler(event.target.value);
  };
}
