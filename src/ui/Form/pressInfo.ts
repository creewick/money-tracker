import type { MouseEvent } from 'react';
import type { InfoHandler } from './InfoHandler';

export function pressInfo(onClick: InfoHandler): (event: MouseEvent<HTMLButtonElement>) => void {
  return (event) => {
    event.preventDefault();
    event.stopPropagation();
    onClick(event.currentTarget);
  };
}
