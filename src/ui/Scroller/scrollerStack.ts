const stack: HTMLElement[] = [];

export const scrollerStack = {
  push: (element: HTMLElement): void => {
    stack.push(element);
  },
  remove: (element: HTMLElement): void => {
    stack.splice(stack.indexOf(element), 1);
  },
  top: (): HTMLElement | null => stack.at(-1) ?? null,
};
